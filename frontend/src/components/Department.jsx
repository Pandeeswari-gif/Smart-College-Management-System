
import React, { useEffect, useState } from "react";
import { getData, addData } from "../services/api";

function Department() {
  const [name, setName] = useState("");
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [search, setSearch] = useState("");

  const loadDepartments = async () => {
    try {
      setLoading(true);
      const data = await getData("departments");
      setDepartments(Array.isArray(data) ? data : []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setMessage("Please enter department name");
      return;
    }

    try {
      setAdding(true);
      setMessage("");

      await addData("departments", {
        name: name.trim()
      });

      setName("");
      setMessage("Department added successfully!");
      await loadDepartments();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setAdding(false);
    }
  };

  const filteredDepartments = departments.filter((department) =>
    department.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="department-page">

      {/* PAGE INTRODUCTION */}

      <div className="module-heading">
        <div>
          <span className="module-eyebrow">ACADEMIC MANAGEMENT</span>
          <h1>Department Management</h1>
          <p>Manage, organize and monitor your college departments.</p>
        </div>

        <div className="module-heading-icon">🏛️</div>
      </div>

      {/* STATISTICS */}

      <div className="department-stats">

        <div className="department-stat-card">
          <div className="stat-icon stat-purple">▦</div>
          <div>
            <span>Total Departments</span>
            <h2>{departments.length}</h2>
            <small>Registered departments</small>
          </div>
        </div>

        <div className="department-stat-card">
          <div className="stat-icon stat-green">✓</div>
          <div>
            <span>Department Records</span>
            <h2>{departments.length}</h2>
            <small>Available in the system</small>
          </div>
        </div>

        <div className="department-stat-card">
          <div className="stat-icon stat-orange">✦</div>
          <div>
            <span>Management</span>
            <h2>Active</h2>
            <small>Department workspace</small>
          </div>
        </div>

      </div>

      {/* ADD DEPARTMENT */}

      <section className="department-form-card">

        <div className="department-card-heading">
          <div className="department-heading-icon">＋</div>

          <div>
            <h2>Add New Department</h2>
            <p>Enter the department name to create a new record.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="department-form">

          <div className="department-input-group">
            <label htmlFor="departmentName">
              Department Name
            </label>

            <input
              id="departmentName"
              type="text"
              placeholder="Example: Information Technology"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="department-submit"
            disabled={adding}
          >
            {adding ? "Adding..." : "+ Add Department"}
          </button>

        </form>

        {message && (
          <div
            className={`department-message ${
              message.toLowerCase().includes("success")
                ? "success"
                : "error"
            }`}
            role="status"
          >
            {message}
          </div>
        )}

      </section>

      {/* DEPARTMENT TABLE */}

      <section className="department-list-card">

        <div className="department-list-header">

          <div>
            <h2>All Departments</h2>
            <p>View and search your registered departments.</p>
          </div>

          <div className="department-search">
            <span>⌕</span>

            <input
              type="search"
              placeholder="Search departments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

        </div>

        <div className="department-table-wrapper">

          <table className="department-table">

            <thead>
              <tr>
                <th>S.NO</th>
                <th>DEPARTMENT NAME</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan="3" className="department-empty">
                    Loading departments...
                  </td>
                </tr>
              ) : filteredDepartments.length > 0 ? (

                filteredDepartments.map((department, index) => (
                  <tr key={department._id || index}>

                    <td>
                      <span className="department-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </td>

                    <td>
                      <div className="department-name-cell">
                        <div className="department-row-icon">▦</div>
                        <strong>{department.name}</strong>
                      </div>
                    </td>

                    <td>
                      <span className="department-status">
                        <span></span>
                        Registered
                      </span>
                    </td>

                  </tr>
                ))

              ) : (
                <tr>
                  <td colSpan="3" className="department-empty">
                    {search
                      ? "No matching departments found."
                      : "No departments available. Add your first department above."}
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        <div className="department-table-footer">
          Showing {filteredDepartments.length} of {departments.length} departments
        </div>

      </section>

    </div>
  );
}

export default Department;
