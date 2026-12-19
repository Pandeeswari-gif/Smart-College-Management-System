import React, { useEffect, useState } from "react";
import { getData, addData } from "../services/api";

function Staff() {
  const [staff, setStaff] = useState([]);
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
      const staffData = await getData("staff");
      const departmentData = await getData("departments");

      setStaff(Array.isArray(staffData) ? staffData : []);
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
      await addData("staff", {
        ...form,
        age: Number(form.age)
      });

      setForm({
        name: "",
        email: "",
        age: "",
        department: ""
      });

      setMessage("Staff added successfully!");
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="module">
      <h2>Staff Management</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Staff Name"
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

        <button type="submit">Add Staff</button>
      </form>

      <p className="message">{message}</p>

      <h3>Staff List</h3>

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
          {staff.map((item, index) => (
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

export default Staff;