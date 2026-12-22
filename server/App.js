
require("dotenv").config();

const dns = require("node:dns");

// ==================================
// DNS CONFIGURATION
// ==================================

if (process.env.NODE_ENV === "development") {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
  console.log("Development DNS: Google DNS enabled");
}

// ==================================
// IMPORT PACKAGES
// ==================================

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("node:path");
const fs = require("node:fs");

const app = express();

// ==================================
// SERVER CONFIGURATION
// ==================================

const PORT = Number(process.env.PORT) || 5001;

let server = null;
let isShuttingDown = false;

// ==================================
// UPLOAD DIRECTORY
// ==================================

const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}


// ==================================
// CORS CONFIGURATION
// ==================================

const allowedOrigins = [
  "https://smartcampus-frontend-liard.vercel.app",
  ...(process.env.CLIENT_URL || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean),
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175"
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin.replace(/\/+$/, ""))) {
        return callback(null, true);
      }

      console.error("Blocked CORS origin:", origin);
      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
  })
);


// ==================================
// BODY PARSER
// ==================================

app.use(express.json({ limit: "10mb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "10mb"
  })
);

// ==================================
// STATIC UPLOADS
// ==================================

app.use("/uploads", express.static(uploadDir));

// ==================================
// IMPORT ROUTES
// ==================================

const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");

const departmentRoutes = require("./routes/departmentRoutes");
const staffRoutes = require("./routes/staffRoutes");
const studentRoutes = require("./routes/studentRoutes");
const parentRoutes = require("./routes/parentRoutes");
const userRoutes = require("./routes/userRoutes");

// ==================================
// DATABASE STATUS
// ==================================

function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}

mongoose.connection.on("connected", () => {
  console.log("MongoDB Atlas Connected Successfully!");
});

mongoose.connection.on("disconnected", () => {
  console.log("MongoDB Atlas Disconnected!");
});

mongoose.connection.on("error", (error) => {
  console.error("MongoDB Error:", error.message);
});

// ==================================
// DATABASE MIDDLEWARE
// ==================================

function checkDatabase(req, res, next) {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: "MongoDB Atlas is not connected."
    });
  }

  next();
}

// ==================================
// AUTH ROUTES
// ==================================

app.use("/auth", checkDatabase, authRoutes);

// ==================================
// PROTECTED ROUTES
// ==================================

app.use("/departments", checkDatabase, authMiddleware, departmentRoutes);
app.use("/staff", checkDatabase, authMiddleware, staffRoutes);
app.use("/students", checkDatabase, authMiddleware, studentRoutes);
app.use("/parents", checkDatabase, authMiddleware, parentRoutes);
app.use("/users", checkDatabase, authMiddleware, userRoutes);

// ==================================
// HOME ROUTE
// ==================================

app.get("/", (req, res) => {
  const connected = isDatabaseConnected();

  res.status(connected ? 200 : 503).json({
    success: connected,
    message: "Smart College Management System API is running",
    server: "Running",
    database: connected ? "Connected" : "Disconnected",
    databaseType: "MongoDB Atlas",
    databaseName: mongoose.connection.name || "Not Connected",

    endpoints: {
      register: "POST /auth/register",
      login: "POST /auth/login",
      departments: "/departments",
      staff: "/staff",
      students: "/students",
      parents: "/parents",
      users: "/users",
      profilePictures: "/uploads",
      health: "/health"
    }
  });
});

// ==================================
// HEALTH CHECK
// ==================================

app.get("/health", (req, res) => {
  const connected = isDatabaseConnected();

  res.status(connected ? 200 : 503).json({
    success: connected,
    server: "Running",
    database: connected ? "Connected" : "Disconnected",
    databaseType: "MongoDB Atlas",
    databaseName: mongoose.connection.name || "Not Connected",
    databaseState: mongoose.connection.readyState
  });
});

// ==================================
// 404 HANDLER
// ==================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route Not Found: ${req.method} ${req.originalUrl}`
  });
});

// ==================================
// GLOBAL ERROR HANDLER
// ==================================

app.use((err, req, res, next) => {
  console.error("API Error:", err.message);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

// ==================================
// MONGODB URI VALIDATION
// ==================================

function validateMongoURI(uri) {
  if (!uri) {
    throw new Error("MONGODB_URI missing in server/.env");
  }

  if (
    !uri.startsWith("mongodb+srv://") &&
    !uri.startsWith("mongodb://")
  ) {
    throw new Error("Invalid MongoDB URI format.");
  }

  if (uri.startsWith("mongodb+srv://")) {
    const hostPart = uri
      .split("@")[1]
      ?.split("/")[0]
      ?.split("?")[0];

    if (!hostPart || hostPart.includes(":")) {
      throw new Error(
        "Invalid MongoDB SRV URI. Check username, password and cluster hostname. Do not add a port number."
      );
    }
  }

  return uri;
}

// ==================================
// MONGODB ATLAS CONNECTION
// ==================================

async function connectDatabase() {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET missing in server/.env");
  }

  const mongodbUri = validateMongoURI(
    process.env.MONGODB_URI?.trim()
  );

  console.log("Connecting to MongoDB Atlas...");

  await mongoose.connect(mongodbUri, {
    serverSelectionTimeoutMS: 20000,
    connectTimeoutMS: 20000,
    socketTimeoutMS: 45000,
    maxPoolSize: 10,
    family: 4
  });

  console.log("Database Name:", mongoose.connection.name);
}

// ==================================
// GRACEFUL SHUTDOWN
// ==================================

async function shutdown() {
  if (isShuttingDown) return;

  isShuttingDown = true;

  console.log("\nShutting down application...");

  try {
    if (server) {
      await new Promise((resolve) => {
        server.close(() => resolve());
      });
    }

    await mongoose.disconnect();

    console.log("MongoDB Atlas disconnected.");
    console.log("Application stopped.");

    process.exit(0);
  } catch (error) {
    console.error("Shutdown error:", error.message);
    process.exit(1);
  }
}

// ==================================
// START SERVER
// ==================================

async function startServer() {
  try {
    await connectDatabase();

    if (isShuttingDown) return;

    server = app.listen(PORT, "0.0.0.0", () => {
      console.log("===================================");
      console.log("SMART COLLEGE MANAGEMENT SYSTEM");
      console.log("===================================");
      console.log("SERVER STARTED SUCCESSFULLY");
      console.log(`Server Port: ${PORT}`);
      console.log(`Health Check: http://localhost:${PORT}/health`);
      console.log("Database: MongoDB Atlas");
      console.log("===================================");
    });

    server.on("error", (error) => {
      console.error("HTTP Server Error:", error.message);

      if (error.code === "EADDRINUSE") {
        console.error(`Port ${PORT} is already in use.`);
      }

      process.exit(1);
    });

  } catch (error) {
    console.error("MongoDB Atlas Connection Failed!");
    console.error("Error Name:", error.name);
    console.error("Error Message:", error.message);

    process.exit(1);
  }
}

// ==================================
// SHUTDOWN HANDLERS
// ==================================

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

// ==================================
// START APPLICATION
// ==================================

startServer();
