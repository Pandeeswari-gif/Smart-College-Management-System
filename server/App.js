
const dns = require("node:dns");

// MongoDB Atlas DNS configuration
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("node:path");

const app = express();
const PORT = process.env.PORT || 5001;

// ==================================
// MIDDLEWARE
// ==================================

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static files if available
app.use(express.static(path.join(__dirname, "public")));

// ==================================
// IMPORT ROUTES
// ==================================

// Authentication routes
const authRoutes = require("./routes/authRoutes");

// JWT middleware
const authMiddleware = require("./middleware/authMiddleware");

// Existing management routes
const departmentRoutes = require("./routes/departmentRoutes");
const staffRoutes = require("./routes/staffRoutes");
const studentRoutes = require("./routes/studentRoutes");
const parentRoutes = require("./routes/parentRoutes");

// ==================================
// PUBLIC API ROUTES
// ==================================

// Registration and Login do not require a token
app.use("/auth", authRoutes);

// ==================================
// PROTECTED API ROUTES
// ==================================

// All these routes require a valid JWT token

app.use("/departments", authMiddleware, departmentRoutes);

app.use("/staff", authMiddleware, staffRoutes);

app.use("/students", authMiddleware, studentRoutes);

app.use("/parents", authMiddleware, parentRoutes);

// ==================================
// HOME ROUTE
// ==================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "College Management System API is running",
    endpoints: {
      register: "POST /auth/register",
      login: "POST /auth/login",
      departments: "/departments",
      staff: "/staff",
      students: "/students",
      parents: "/parents"
    }
  });
});

// ==================================
// 404 HANDLER
// ==================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found"
  });
});

// ==================================
// MONGODB CONNECTION
// ==================================

async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing in .env file");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing in .env file");
    }

    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000
    });

    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
      console.log("Authentication API: /auth");
      console.log("Protected APIs: /departments, /staff, /students, /parents");
    });

  } catch (error) {
    console.error("Server Startup Error:", error.message);
    process.exitCode = 1;
  }
}

startServer();
