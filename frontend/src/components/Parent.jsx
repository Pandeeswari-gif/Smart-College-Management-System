
import React, { useEffect, useMemo, useState } from "react";
import { getData, addData } from "../services/api";

function Parent() {
  const [parents, setParents] = useState([]);
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [form, setForm] = useState({
    name: "",
    age: "",
    student: ""
  });

  const loadData = async () => {
    try {
      setLoading(true);

      const [parentData, studentData] = await Promise.all([
        getData("parents"),
        getData("students")
      ]);

      setParents(Array.isArray(parentData) ? parentData : []);
      setStudents(Array.isArray(studentData) ? studentData : []);
    } catch (error) {
      setMessage(error.message || "Unable to load parent details.");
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

    if (!form.name.trim() || !form.age || !form.student) {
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

      await addData("parents", {
        ...form,
        name: form.name.trim(),
        age: Number(form.age)
      });

      setForm({
        name: "",
        age: "",
        student: ""
      });

      setMessage("Parent added successfully!");
      setMessageType("success");

      await loadData();
    } catch (error) {
      setMessage(error.message || "Unable to add parent.");
      setMessageType("error");
    } finally {
      setAdding(false);
    }
  };

  const filteredParents = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return parents.filter((item) => {
      const studentName =
        typeof item.student === "object"
          ? item.student?.name || ""
          : "";

      return (
        item.name?.toLowerCase().includes(searchValue) ||
        studentName.toLowerCase().includes(searchValue)
      );
    });
  }, [parents, search]);

  return (
    <div className="parent-page">

      {/* Page Heading */}
      <div className="parent-heading">
        <div>
          <span className="parent-eyebrow">FAMILY MANAGEMENT</span>
          <h1>Parent Management</h1>
          <p>Manage parent information and connect parents with students.</p>
        </div>

        <div className="parent-heading-icon">♧</div>
      </div>

      {/* Statistics */}
      <div className="parent-stats">

        <div className="parent-stat-card">
          <div className="parent-stat-icon purple">♧</div>
          <div>
            <p>Total Parents</p>
            <h2>{parents.length}</h2>
            <span>Registered parents</span>
          </div>
        </div>

        <div className="parent-stat-card">
          <div className="parent-stat-icon blue">♙</div>
          <div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
            <span>Available student records</span>
          </div>
        </div>

        <div className="parent-stat-card">
          <div className="parent-stat-icon green">✓</div>
          <div>
            <p>Displayed Parents</p>
            <h2>{filteredParents.length}</h2>
            <span>Matching records</span>
          </div>
        </div>

      </div>

      {/* Registration Form */}
      <div className="parent-form-card">

        <div className="parent-card-heading">
          <div className="parent-card-icon">＋</div>
          <div>
            <h2>Register New Parent</h2>
            <p>Enter parent details and select the associated student.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="parent-form">

          <div className="parent-form-grid">

            <div className="parent-field">
              <label>Parent Name <span>*</span></label>
              <input
                type="text"
                name="name"
                placeholder="Enter parent full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="parent-field">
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

            <div className="parent-field parent-student-field">
              <label>Associated Student <span>*</span></label>
              <select
                name="student"
                value={form.student}
                onChange={handleChange}
                required
              >
                <option value="">Select Student</option>

                {students.map((student) => (
                  <option key={student._id} value={student._id}>
                    {student.name}
                  </option>
                ))}
              </select>

              {students.length === 0 && (
                <small>No students available. Register a student first.</small>
              )}
            </div>

          </div>

          {message && (
            <div className={`parent-message ${messageType}`}>
              {messageType === "success" ? "✓" : "!"} {message}
            </div>
          )}

          <div className="parent-form-actions">

            <button
              type="button"
              className="parent-clear-btn"
              onClick={() => {
                setForm({
                  name: "",
                  age: "",
                  student: ""
                });
                setMessage("");
              }}
            >
              Clear Form
            </button>

            <button
              type="submit"
              className="parent-submit-btn"
              disabled={adding || students.length === 0}
            >
              {adding ? "Adding Parent..." : "＋ Register Parent"}
            </button>

          </div>

        </form>
      </div>

      {/* Parent Directory */}
      <div className="parent-list-card">

        <div className="parent-list-heading">
          <div>
            <h2>Parent Directory</h2>
            <p>View and search registered parent information.</p>
          </div>

          <div className="parent-record-count">
            {parents.length} Records
          </div>
        </div>

        <div className="parent-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search by parent name or student name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="parent-table-wrapper">
          <table className="parent-table">

            <thead>
              <tr>
                <th>S.NO</th>
                <th>PARENT NAME</th>
                <th>AGE</th>
                <th>ASSOCIATED STUDENT</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="parent-empty">
                    Loading parent records...
                  </td>
                </tr>
              ) : filteredParents.length > 0 ? (
                filteredParents.map((item, index) => (
                  <tr key={item._id || index}>

                    <td>
                      <span className="parent-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </td>

                    <td>
                      <div className="parent-person">
                        <div className="parent-avatar">
                          {item.name?.charAt(0)?.toUpperCase() || "P"}
                        </div>
                        <strong>{item.name}</strong>
                      </div>
                    </td>

                    <td>{item.age}</td>

                    <td>
                      <span className="parent-student-tag">
                        {item.student?.name || "Not assigned"}
                      </span>
                    </td>

                    <td>
                      <span className="parent-status">
                        <span></span> Registered
                      </span>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="parent-empty">
                    {search
                      ? "No matching parent records found."
                      : "No parents registered yet."}
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="parent-table-footer">
          Showing {filteredParents.length} of {parents.length} parent records
        </div>

      </div>

    </div>
  );
}

export default Parent;
