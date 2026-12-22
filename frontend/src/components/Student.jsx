
import React, { useEffect, useMemo, useState } from "react";
import { getData, addData } from "../services/api";

function Student() {
  const [students, setStudents] = useState([]);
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

      const [studentData, departmentData] = await Promise.all([
        getData("students"),
        getData("departments")
      ]);

      setStudents(Array.isArray(studentData) ? studentData : []);
      setDepartments(Array.isArray(departmentData) ? departmentData : []);
    } catch (error) {
      setMessage(error.message || "Unable to load student details.");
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

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.age ||
      !form.department
    ) {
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

      await addData("students", {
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

      setMessage("Student added successfully!");
      setMessageType("success");

      await loadData();
    } catch (error) {
      setMessage(error.message || "Unable to add student.");
      setMessageType("error");
    } finally {
      setAdding(false);
    }
  };

  const filteredStudents = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return students.filter((item) => {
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
  }, [students, search]);

  return (
    <div className="student-page">

      {/* Page Heading */}
      <div className="student-heading">
        <div>
          <span className="student-eyebrow">ACADEMIC MANAGEMENT</span>
          <h1>Student Management</h1>
          <p>Manage student profiles, academic details and department information.</p>
        </div>

        <div className="student-heading-icon">♙</div>
      </div>

      {/* Statistics */}
      <div className="student-stats">

        <div className="student-stat-card">
          <div className="student-stat-icon purple">♙</div>
          <div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
            <span>Registered students</span>
          </div>
        </div>

        <div className="student-stat-card">
          <div className="student-stat-icon blue">▤</div>
          <div>
            <p>Departments</p>
            <h2>{departments.length}</h2>
            <span>Available departments</span>
          </div>
        </div>

        <div className="student-stat-card">
          <div className="student-stat-icon green">✓</div>
          <div>
            <p>Displayed Students</p>
            <h2>{filteredStudents.length}</h2>
            <span>Matching records</span>
          </div>
        </div>

      </div>

      {/* Registration Form */}
      <div className="student-form-card">

        <div className="student-card-heading">
          <div className="student-card-icon">＋</div>
          <div>
            <h2>Register New Student</h2>
            <p>Enter student details to create a student record.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="student-form">

          <div className="student-form-grid">

            <div className="student-field">
              <label>Student Name <span>*</span></label>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="student-field">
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

            <div className="student-field">
              <label>Age <span>*</span></label>
              <input
                type="number"
                name="age"
                min="1"
                placeholder="Enter age"
                value={form.age}
                onChange={handleChange}
                required
              />
            </div>

            <div className="student-field">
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

              {departments.length === 0 && (
                <small>Please create a department first.</small>
              )}
            </div>

          </div>

          {message && (
            <div className={`student-message ${messageType}`}>
              {messageType === "success" ? "✓" : "!"} {message}
            </div>
          )}

          <div className="student-form-actions">

            <button
              type="button"
              className="student-clear-btn"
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
              className="student-submit-btn"
              disabled={adding || departments.length === 0}
            >
              {adding ? "Adding Student..." : "＋ Add Student"}
            </button>

          </div>

        </form>
      </div>

      {/* Student Directory */}
      <div className="student-list-card">

        <div className="student-list-heading">
          <div>
            <h2>Student Directory</h2>
            <p>View and search all registered students.</p>
          </div>

          <div className="student-record-count">
            {students.length} Records
          </div>
        </div>

        <div className="student-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search by name, email or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="student-table-wrapper">
          <table className="student-table">

            <thead>
              <tr>
                <th>S.NO</th>
                <th>STUDENT</th>
                <th>EMAIL ADDRESS</th>
                <th>AGE</th>
                <th>DEPARTMENT</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="student-empty">
                    Loading student records...
                  </td>
                </tr>
              ) : filteredStudents.length > 0 ? (
                filteredStudents.map((item, index) => (
                  <tr key={item._id || index}>

                    <td>
                      <span className="student-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </td>

                    <td>
                      <div className="student-person">
                        <div className="student-avatar">
                          {item.name?.charAt(0)?.toUpperCase() || "S"}
                        </div>
                        <strong>{item.name}</strong>
                      </div>
                    </td>

                    <td>{item.email}</td>

                    <td>{item.age}</td>

                    <td>
                      <span className="student-department-tag">
                        {item.department?.name || "Not assigned"}
                      </span>
                    </td>

                    <td>
                      <span className="student-status">
                        <span></span> Registered
                      </span>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="student-empty">
                    {search
                      ? "No matching student records found."
                      : "No students registered yet."}
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="student-table-footer">
          Showing {filteredStudents.length} of {students.length} student records
        </div>

      </div>

    </div>
  );
}

export default Student;
