
import React from "react";
import {
  Routes,
  Route,
  Navigate,
  Link,
  Outlet,
  useNavigate
} from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import Department from "./components/Department";
import Staff from "./components/Staff";
import Student from "./components/Student";
import Parent from "./components/Parent";

import "./App.css";

function ProtectedRoute() {
  const token = localStorage.getItem("token");

  return token ? <Outlet /> : <Navigate to="/login" replace />;
}

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <header className="dashboard-header">
        <h2>College Management System</h2>
        <div>
          <span>Welcome, {user.name || "User"}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <nav className="dashboard-nav">
        <Link to="/departments">Departments</Link>
        <Link to="/staff">Staff</Link>
        <Link to="/students">Students</Link>
        <Link to="/parents">Parents</Link>
      </nav>

      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Dashboard />}>
          <Route
            path="/departments"
            element={<Department />}
          />
          <Route path="/staff" element={<Staff />} />
          <Route path="/students" element={<Student />} />
          <Route path="/parents" element={<Parent />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/departments" replace />} />
      <Route path="*" element={<Navigate to="/departments" replace />} />
    </Routes>
  );
}

export default App;
