
import React from "react";

import {
  Routes,
  Route,
  Navigate,
  Link,
  Outlet,
  useNavigate
} from "react-router-dom";

// Components
import Login from "./components/Login";
import Register from "./components/Register";
import Department from "./components/Department";
import Staff from "./components/Staff";
import Student from "./components/Student";
import Parent from "./components/Parent";
import AddUser from "./components/AddUser";

// CSS
import "./App.css";

// Protected Route
function ProtectedRoute() {
  const token = localStorage.getItem("token");

  return token ? <Outlet /> : <Navigate to="/login" replace />;
}

// Dashboard
function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <div className="dashboard">

      {/* Header */}
      <header className="dashboard-header">

        <h2>College Management System</h2>

        <div className="dashboard-user">

          <span>
            Welcome, {user.name || "User"}
          </span>

          <button onClick={handleLogout}>
            Logout
          </button>

        </div>

      </header>

      {/* Navigation */}
      <nav className="dashboard-nav">

        <Link to="/departments">
          Departments
        </Link>

        <Link to="/staff">
          Staff
        </Link>

        <Link to="/students">
          Students
        </Link>

        <Link to="/parents">
          Parents
        </Link>

        <Link to="/add-user">
          Add User
        </Link>

      </nav>

      {/* Main Content */}
      <main className="dashboard-content">
        <Outlet />
      </main>

    </div>
  );
}

// Main App
function App() {
  return (

    <Routes>

      {/* Public Routes */}
      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>

        <Route element={<Dashboard />}>

          <Route
            path="/departments"
            element={<Department />}
          />

          <Route
            path="/staff"
            element={<Staff />}
          />

          <Route
            path="/students"
            element={<Student />}
          />

          <Route
            path="/parents"
            element={<Parent />}
          />

          {/* Add User Route */}
          <Route
            path="/add-user"
            element={<AddUser />}
          />

        </Route>

      </Route>

      {/* Default Routes */}
      <Route
        path="/"
        element={<Navigate to="/departments" replace />}
      />

      <Route
        path="*"
        element={<Navigate to="/departments" replace />}
      />

    </Routes>

  );
}

export default App;
