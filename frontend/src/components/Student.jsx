import React, { useEffect, useState } from "react";
import { getData, addData } from "../services/api";

function Student() {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    department: ""
  });

  const [message, setMessage] = useState("");

  const loadData = async () => {
    try {
      const studentData = await getData("students");
      const departmentData = await getData("departments");

      setStudents(Array.isArray(studentData) ? studentData : []);
      setDepartments(Array.isArray(departmentData) ? departmentData : []);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addData("students", {
        ...form,
        age: Number(form.age)
      });

      setForm({
        name: "",
        email: "",
        age: "",
        department: ""
      });

      setMessage("Student added successfully!");
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="module">
      <h2>Student Management</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="age"
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
        />

        <select
          name="department"
          value={form.department}
          onChange={handleChange}
          required
        >
          <option value="">Select Department</option>

          {departments.map((department) => (
            <option key={department._id} value={department._id}>
              {department.name}
            </option>
          ))}
        </select>

        <button type="submit">Add Student</button>
      </form>

      <p className="message">{message}</p>

      <h3>Student List</h3>

      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Department</th>
          </tr>
        </thead>

        <tbody>
          {students.map((item, index) => (
            <tr key={item._id || index}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.age}</td>
              <td>
                {item.department?.name || "Not assigned"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Student;