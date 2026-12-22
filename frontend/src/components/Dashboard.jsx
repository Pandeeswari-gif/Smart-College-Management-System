
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { getData } from "../services/api";

function Dashboard() {
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  })();

  const [stats, setStats] = useState({
    departments: 0,
    staff: 0,
    students: 0,
    parents: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const results = await Promise.allSettled([
          getData("departments"),
          getData("staff"),
          getData("students"),
          getData("parents")
        ]);

        const getCount = (result) => {
          if (result.status !== "fulfilled") return 0;

          const data = result.value;

          if (Array.isArray(data)) return data.length;
          if (Array.isArray(data?.data)) return data.data.length;
          if (Array.isArray(data?.departments)) return data.departments.length;
          if (Array.isArray(data?.staff)) return data.staff.length;
          if (Array.isArray(data?.students)) return data.students.length;
          if (Array.isArray(data?.parents)) return data.parents.length;

          return 0;
        };

        setStats({
          departments: getCount(results[0]),
          staff: getCount(results[1]),
          students: getCount(results[2]),
          parents: getCount(results[3])
        });
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  const cards = [
    {
      title: "Departments",
      count: stats.departments,
      description: "Manage college departments",
      icon: "▦",
      color: "purple",
      path: "/departments"
    },
    {
      title: "Staff Members",
      count: stats.staff,
      description: "Manage teaching and non-teaching staff",
      icon: "♙",
      color: "blue",
      path: "/staff"
    },
    {
      title: "Students",
      count: stats.students,
      description: "View and manage student records",
      icon: "♧",
      color: "green",
      path: "/students"
    },
    {
      title: "Parents",
      count: stats.parents,
      description: "Manage parent information",
      icon: "♡",
      color: "orange",
      path: "/parents"
    }
  ];

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  return (
    <div className="smart-dashboard">

      <section className="dashboard-welcome">
        <div className="dashboard-welcome-content">
          <span className="dashboard-welcome-tag">
            ✦ SMART CAMPUS MANAGEMENT
          </span>

          <h1>
            Welcome back,
            <br />
            {user?.name || "User"}!
          </h1>

          <p>
            Manage your college activities from one place.
            Stay connected, organized and productive.
          </p>

          <NavLink to="/departments" className="dashboard-primary-btn">
            Explore Workspace <span>→</span>
          </NavLink>
        </div>

        <div className="dashboard-welcome-art">
          <div className="dashboard-art-circle">
            <span>🎓</span>
          </div>
          <div className="dashboard-art-label">
            <span>✦</span> SmartCampus
          </div>
        </div>
      </section>

      <section className="dashboard-section-heading">
        <div>
          <span>OVERVIEW</span>
          <h2>Campus at a glance</h2>
          <p>Here is your college management summary.</p>
        </div>

        <div className="dashboard-date">
          <span>▦</span>
          {today}
        </div>
      </section>

      <section className="dashboard-stats-grid">
        {cards.map((card) => (
          <NavLink
            to={card.path}
            className="dashboard-stat-card"
            key={card.title}
          >
            <div className={`dashboard-stat-icon ${card.color}`}>
              {card.icon}
            </div>

            <div className="dashboard-stat-info">
              <span>{card.title}</span>
              <h2>{loading ? "..." : card.count}</h2>
              <p>{card.description}</p>
            </div>

            <span className="dashboard-stat-arrow">↗</span>
          </NavLink>
        ))}
      </section>

      <section className="dashboard-bottom-grid">

        <div className="dashboard-quick-panel">
          <div className="dashboard-panel-heading">
            <div>
              <span>QUICK ACCESS</span>
              <h3>Management workspace</h3>
            </div>
            <span className="dashboard-panel-symbol">✦</span>
          </div>

          <div className="dashboard-quick-links">
            <NavLink to="/departments">
              <span>▦</span>
              <div>
                <strong>Departments</strong>
                <small>Organize departments</small>
              </div>
              <b>→</b>
            </NavLink>

            <NavLink to="/staff">
              <span>♙</span>
              <div>
                <strong>Staff Management</strong>
                <small>Maintain staff records</small>
              </div>
              <b>→</b>
            </NavLink>

            <NavLink to="/students">
              <span>♧</span>
              <div>
                <strong>Student Management</strong>
                <small>Maintain student records</small>
              </div>
              <b>→</b>
            </NavLink>

            <NavLink to="/parents">
              <span>♡</span>
              <div>
                <strong>Parent Management</strong>
                <small>Manage parent information</small>
              </div>
              <b>→</b>
            </NavLink>
          </div>
        </div>

        <div className="dashboard-highlight-panel">
          <div className="dashboard-highlight-decoration">✦</div>

          <span>SMART CAMPUS EXPERIENCE</span>

          <h2>
            Everything connected.
            <br />
            Everything organized.
          </h2>

          <p>
            A centralized workspace to manage your college
            departments, staff, students and parents efficiently.
          </p>

          <NavLink to="/add-user" className="dashboard-highlight-btn">
            Add New User <span>→</span>
          </NavLink>

          <div className="dashboard-highlight-bottom">
            <span>SMARTCAMPUS</span>
            <span>COLLEGE ERP</span>
          </div>
        </div>

      </section>

    </div>
  );
}

export default Dashboard;
