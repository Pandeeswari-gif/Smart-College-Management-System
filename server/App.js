
const dns = require("node:dns");

// Load environment variables
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("node:path");
const fs = require("node:fs");

const app = express();
const PORT = process.env.PORT || 5001;

// ==================================
// DNS CONFIGURATION
// ==================================

// Use Windows default DNS resolver.
// If Atlas DNS fails, test DNS separately.
 
// ==================================
// CREATE UPLOADS DIRECTORY
// ==================================

const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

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

// Serve uploaded profile pictures
app.use("/uploads", express.static(uploadDir));

// ==================================
// IMPORT ROUTES
// ==================================

// Authentication
const authRoutes = require("./routes/authRoutes");

// JWT Middleware
const authMiddleware = require("./middleware/authMiddleware");

// Management routes
const departmentRoutes = require("./routes/departmentRoutes");
const staffRoutes = require("./routes/staffRoutes");
const studentRoutes = require("./routes/studentRoutes");
const parentRoutes = require("./routes/parentRoutes");

// User management route
const userRoutes = require("./routes/userRoutes");

// ==================================
// PUBLIC ROUTES
// ==================================

app.use("/auth", authRoutes);

// ==================================
// PROTECTED ROUTES
// ==================================

app.use("/departments", authMiddleware, departmentRoutes);

app.use("/staff", authMiddleware, staffRoutes);

app.use("/students", authMiddleware, studentRoutes);

app.use("/parents", authMiddleware, parentRoutes);

// Add new user and upload profile picture
app.use("/users", authMiddleware, userRoutes);

// ==================================
// HOME ROUTE
// ==================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Smart College Management System API is running",

    endpoints: {
      register: "POST /auth/register",
      login: "POST /auth/login",
      departments: "/departments",
      staff: "/staff",
      students: "/students",
      parents: "/parents",
      addUser: "POST /users",
      profilePictures: "/uploads"
    }
  });
});

// ==================================
// MULTER ERROR HANDLER
// ==================================

app.use((err, req, res, next) => {
  if (err) {
    console.error("Upload/API Error:", err.message);

    return res.status(400).json({
      success: false,
      message: err.message || "Something went wrong"
    });
  }

  next();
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
      console.log("Department API: /departments");
      console.log("Staff API: /staff");
      console.log("Student API: /students");
      console.log("Parent API: /parents");
      console.log("User API: /users");
      console.log("Profile Picture API: /uploads");
    });

  } catch (error) {
    console.error("Server Startup Error:", error.message);
    process.exitCode = 1;
  }
}

startServer();
