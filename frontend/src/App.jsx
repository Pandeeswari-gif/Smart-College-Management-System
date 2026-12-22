
import React from "react";

import {
  Routes,
  Route,
  Navigate,
  NavLink,
  Outlet,
  useNavigate,
  useLocation
} from "react-router-dom";

// Components
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Department from "./components/Department";
import Staff from "./components/Staff";
import Student from "./components/Student";
import Parent from "./components/Parent";
import AddUser from "./components/AddUser";

import "./App.css";

// ======================================
// SAFE USER DATA
// ======================================

const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    return {};
  }
};

// ======================================
// NAVIGATION ITEMS
// ======================================

const navigationItems = [
  { name: "Overview", path: "/dashboard", icon: "⌂" },
  { name: "Departments", path: "/departments", icon: "▦" },
  { name: "Staff", path: "/staff", icon: "♙" },
  { name: "Students", path: "/students", icon: "♧" },
  { name: "Parents", path: "/parents", icon: "♡" },
  { name: "Add User", path: "/add-user", icon: "+" }
];

// ======================================
// PROTECTED ROUTE
// ======================================

function ProtectedRoute() {
  const token = localStorage.getItem("token");

  return token ? <Outlet /> : <Navigate to="/login" replace />;
}

// ======================================
// DASHBOARD LAYOUT
// ======================================

function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const user = getUser();

  const currentPage =
    navigationItems.find(
      (item) => item.path === location.pathname
    )?.name || "Dashboard";

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  // Current date
  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}

      <aside className="sidebar">

        {/* BRAND */}

        <NavLink to="/dashboard" className="sidebar-brand">

          <div className="brand-icon">S</div>

          <div className="brand-text">
            <h2>SmartCampus</h2>
            <span>COLLEGE MANAGEMENT</span>
          </div>

        </NavLink>

        {/* NAVIGATION LABEL */}

        <div className="sidebar-section-label">
          WORKSPACE
        </div>

        {/* NAVIGATION */}

        <nav className="sidebar-nav">

          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
              title={item.name}
            >

              <span className="sidebar-link-icon">
                {item.icon}
              </span>

              <span className="sidebar-link-text">
                {item.name}
              </span>

              <span className="sidebar-link-arrow">
                ›
              </span>

            </NavLink>
          ))}

        </nav>

        {/* SIDEBAR BOTTOM */}

        <div className="sidebar-bottom">

          <div className="sidebar-help">

            <div className="help-icon">✦</div>

            <h4>Smart Campus</h4>

            <p>
              Your college management, simplified.
            </p>

          </div>

          <button
            className="sidebar-logout"
            onClick={handleLogout}
            type="button"
          >

            <span className="logout-icon">↪</span>

            <span>Sign out</span>

          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      <div className="dashboard-main">

        {/* TOP HEADER */}

        <header className="topbar">

          <div className="topbar-title">

            <span>
              WORKSPACE / {currentPage.toUpperCase()}
            </span>

            <h2>{currentPage}</h2>

          </div>

          <div className="topbar-right">

            <div className="topbar-date">

              <span>▦</span>

              {today}

            </div>

            <div className="topbar-divider"></div>

            <div className="topbar-user">

              <div className="user-avatar">
                {(user?.name || "U").charAt(0).toUpperCase()}
              </div>

              <div className="user-details">

                <strong>
                  {user?.name || "User"}
                </strong>

                <span>
                  {user?.role || "College User"}
                </span>

              </div>

            </div>

          </div>

        </header>

        {/* PAGE CONTENT */}

        <main className="dashboard-content">

          <Outlet context={{ user }} />

        </main>

        {/* FOOTER */}

        <footer className="dashboard-footer">

          <span>
            © {new Date().getFullYear()} SmartCampus
          </span>

          <span>
            Designed for smarter campus management ✦
          </span>

        </footer>

      </div>

    </div>
  );
}

// ======================================
// MAIN APP ROUTES
// ======================================

function App() {
  return (
    <Routes>

      {/* PUBLIC ROUTES */}

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* PROTECTED ROUTES */}

      <Route element={<ProtectedRoute />}>

        <Route element={<DashboardLayout />}>

          {/* DASHBOARD */}

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          {/* ROOT REDIRECT */}

          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          {/* DEPARTMENTS */}

          <Route
            path="/departments"
            element={<Department />}
          />

          {/* STAFF */}

          <Route
            path="/staff"
            element={<Staff />}
          />

          {/* STUDENTS */}

          <Route
            path="/students"
            element={<Student />}
          />

          {/* PARENTS */}

          <Route
            path="/parents"
            element={<Parent />}
          />

          {/* ADD USER */}

          <Route
            path="/add-user"
            element={<AddUser />}
          />

        </Route>

      </Route>

      {/* INVALID ROUTES */}

      <Route
        path="*"
        element={<Navigate to="/dashboard" replace />}
      />

    </Routes>
  );
}

export default App;
