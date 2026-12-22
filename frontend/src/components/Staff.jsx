
import React, { useEffect, useMemo, useState } from "react";
import { getData, addData } from "../services/api";

function Staff() {
  const [staff, setStaff] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    department: ""
  });

  const loadData = async () => {
    try {
      setLoading(true);

      const [staffData, departmentData] = await Promise.all([
        getData("staff"),
        getData("departments")
      ]);

      setStaff(Array.isArray(staffData) ? staffData : []);
      setDepartments(Array.isArray(departmentData) ? departmentData : []);
    } catch (error) {
      setMessage(error.message || "Unable to load staff details.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() ||
        !form.age || !form.department) {
      setMessage("Please fill in all required fields.");
      setMessageType("error");
      return;
    }

    if (Number(form.age) <= 0) {
      setMessage("Please enter a valid age.");
      setMessageType("error");
      return;
    }

    try {
      setAdding(true);
      setMessage("");

      await addData("staff", {
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        age: Number(form.age)
      });

      setForm({
        name: "",
        email: "",
        age: "",
        department: ""
      });

      setMessage("Staff member added successfully!");
      setMessageType("success");

      await loadData();
    } catch (error) {
      setMessage(error.message || "Unable to add staff.");
      setMessageType("error");
    } finally {
      setAdding(false);
    }
  };

  const filteredStaff = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return staff.filter((item) => {
      const departmentName =
        typeof item.department === "object"
          ? item.department?.name || ""
          : "";

      return (
        item.name?.toLowerCase().includes(searchValue) ||
        item.email?.toLowerCase().includes(searchValue) ||
        departmentName.toLowerCase().includes(searchValue)
      );
    });
  }, [staff, search]);

  return (
    <div className="staff-page">

      {/* Page Heading */}
      <div className="staff-heading">
        <div>
          <span className="staff-eyebrow">PEOPLE MANAGEMENT</span>
          <h1>Staff Management</h1>
          <p>Manage faculty members and their department information.</p>
        </div>

        <div className="staff-heading-icon">♙</div>
      </div>

      {/* Statistics */}
      <div className="staff-stats">

        <div className="staff-stat-card">
          <div className="staff-stat-icon purple">♙</div>
          <div>
            <p>Total Staff</p>
            <h2>{staff.length}</h2>
            <span>Registered members</span>
          </div>
        </div>

        <div className="staff-stat-card">
          <div className="staff-stat-icon blue">▤</div>
          <div>
            <p>Departments</p>
            <h2>{departments.length}</h2>
            <span>Available departments</span>
          </div>
        </div>

        <div className="staff-stat-card">
          <div className="staff-stat-icon green">✓</div>
          <div>
            <p>Displayed Staff</p>
            <h2>{filteredStaff.length}</h2>
            <span>Matching records</span>
          </div>
        </div>

      </div>

      {/* Staff Registration Form */}
      <div className="staff-form-card">

        <div className="staff-card-heading">
          <div className="staff-card-icon">＋</div>
          <div>
            <h2>Add New Staff</h2>
            <p>Enter faculty details to register a staff member.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="staff-form">

          <div className="staff-form-grid">

            <div className="staff-field">
              <label>Staff Name <span>*</span></label>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="staff-field">
              <label>Email Address <span>*</span></label>
              <input
                type="email"
                name="email"
                placeholder="example@college.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="staff-field">
              <label>Age <span>*</span></label>
              <input
                type="number"
                name="age"
                placeholder="Enter age"
                min="1"
                value={form.age}
                onChange={handleChange}
                required
              />
            </div>

            <div className="staff-field">
              <label>Department <span>*</span></label>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                required
              >
                <option value="">Select Department</option>

                {departments.map((department) => (
                  <option
                    key={department._id}
                    value={department._id}
                  >
                    {department.name}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {message && (
            <div className={`staff-message ${messageType}`}>
              {messageType === "success" ? "✓" : "!"} {message}
            </div>
          )}

          <div className="staff-form-actions">
            <button
              type="button"
              className="staff-clear-btn"
              onClick={() => {
                setForm({
                  name: "",
                  email: "",
                  age: "",
                  department: ""
                });
                setMessage("");
              }}
            >
              Clear Form
            </button>

            <button
              type="submit"
              className="staff-submit-btn"
              disabled={adding}
            >
              {adding ? "Adding Staff..." : "＋ Add Staff Member"}
            </button>
          </div>

        </form>
      </div>

      {/* Staff Table */}
      <div className="staff-list-card">

        <div className="staff-list-heading">
          <div>
            <h2>Staff Directory</h2>
            <p>View and search registered faculty members.</p>
          </div>

          <div className="staff-record-count">
            {staff.length} Records
          </div>
        </div>

        <div className="staff-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search by name, email or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="staff-table-wrapper">
          <table className="staff-table">
            <thead>
              <tr>
                <th>S.NO</th>
                <th>STAFF MEMBER</th>
                <th>EMAIL ADDRESS</th>
                <th>AGE</th>
                <th>DEPARTMENT</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="staff-empty">
                    Loading staff records...
                  </td>
                </tr>
              ) : filteredStaff.length > 0 ? (
                filteredStaff.map((item, index) => (
                  <tr key={item._id || index}>
                    <td>
                      <span className="staff-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </td>

                    <td>
                      <div className="staff-person">
                        <div className="staff-avatar">
                          {item.name?.charAt(0)?.toUpperCase() || "S"}
                        </div>
                        <strong>{item.name}</strong>
                      </div>
                    </td>

                    <td>{item.email}</td>
                    <td>{item.age}</td>

                    <td>
                      <span className="staff-department-tag">
                        {item.department?.name || "Not assigned"}
                      </span>
                    </td>

                    <td>
                      <span className="staff-status">
                        <span></span> Registered
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="staff-empty">
                    {search
                      ? "No matching staff members found."
                      : "No staff members registered yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="staff-table-footer">
          Showing {filteredStaff.length} of {staff.length} staff members
        </div>

      </div>

    </div>
  );
}

export default Staff;
