
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("node:path");
const fs = require("node:fs");

const app = express();

// ==================================
// SERVER CONFIGURATION
// ==================================

const PORT = process.env.PORT || 5001;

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

app.use(
  cors({
    origin: [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175"
],
    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS"
    ],
    allowedHeaders: [
      "Content-Type",
      "Authorization"
    ],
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
  console.log("MongoDB Local Connected Successfully!");
});

mongoose.connection.on("disconnected", () => {
  console.log("MongoDB Disconnected!");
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
      message: "Local MongoDB is not connected. Please try again later."
    });
  }

  next();
}

// ==================================
// PUBLIC AUTH ROUTES
// ==================================

app.use("/auth", checkDatabase, authRoutes);

// ==================================
// PROTECTED ROUTES
// ==================================

app.use(
  "/departments",
  checkDatabase,
  authMiddleware,
  departmentRoutes
);

app.use(
  "/staff",
  checkDatabase,
  authMiddleware,
  staffRoutes
);

app.use(
  "/students",
  checkDatabase,
  authMiddleware,
  studentRoutes
);

app.use(
  "/parents",
  checkDatabase,
  authMiddleware,
  parentRoutes
);

app.use(
  "/users",
  checkDatabase,
  authMiddleware,
  userRoutes
);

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
    databaseType: "Local MongoDB",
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
    databaseType: "Local MongoDB",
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
  console.error("API Error:", err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

// ==================================
// LOCAL MONGODB CONNECTION
// ==================================

async function connectDatabase() {
  if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET missing in server/.env");
    return;
  }

  const MONGODB_URI =
    process.env.MONGODB_URI ||
    "mongodb://127.0.0.1:27017/smartcollege";

  let retryDelay = 5000;

  while (!isShuttingDown) {
    try {
      console.log("Connecting to Local MongoDB...");
      console.log("Database: smartcollege");

      await mongoose.connect(MONGODB_URI, {
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
        socketTimeoutMS: 45000
      });

      console.log("MongoDB Local Connected Successfully!");
      console.log("Database Name:", mongoose.connection.name);

      return;

    } catch (error) {
      console.error("Local MongoDB Connection Failed!");
      console.error("Error Name:", error.name);
      console.error("Error Message:", error.message);

      if (isShuttingDown) break;

      console.log(
        `Retrying in ${retryDelay / 1000} seconds...`
      );

      await new Promise((resolve) => {
        setTimeout(resolve, retryDelay);
      });

      retryDelay = Math.min(retryDelay * 2, 30000);
    }
  }
}

// ==================================
// START HTTP SERVER
// ==================================

const server = app.listen(PORT, () => {
  console.log("===================================");
  console.log("SMART COLLEGE MANAGEMENT SYSTEM");
  console.log("===================================");
  console.log("SERVER STARTED SUCCESSFULLY");
  console.log(`Server URL: http://localhost:${PORT}`);
  console.log(`Health Check: http://localhost:${PORT}/health`);
  console.log("Database: Local MongoDB");
  console.log("===================================");
});

// ==================================
// HANDLE SERVER ERRORS
// ==================================

server.on("error", (error) => {
  console.error("HTTP Server Error:", error.message);

  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use.`);
  }
});

// ==================================
// START DATABASE CONNECTION
// ==================================

connectDatabase();

// ==================================
// GRACEFUL SHUTDOWN
// ==================================

async function shutdown() {
  if (isShuttingDown) return;

  isShuttingDown = true;

  console.log("\nShutting down application...");

  server.close(async () => {
    try {
      await mongoose.disconnect();

      console.log("Local MongoDB disconnected.");
      console.log("Application stopped.");

      process.exit(0);

    } catch (error) {
      console.error("Shutdown error:", error.message);
      process.exit(1);
    }
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
