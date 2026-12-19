import React, { useEffect, useState } from "react";
import { getData, addData } from "../services/api";

function Parent() {
  const [parents, setParents] = useState([]);
  const [students, setStudents] = useState([]);

  const [form, setForm] = useState({
    name: "",
    age: "",
    student: ""
  });

  const [message, setMessage] = useState("");

  const loadData = async () => {
    try {
      const parentData = await getData("parents");
      const studentData = await getData("students");

      setParents(Array.isArray(parentData) ? parentData : []);
      setStudents(Array.isArray(studentData) ? studentData : []);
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
      await addData("parents", {
        ...form,
        age: Number(form.age)
      });

      setForm({
        name: "",
        age: "",
        student: ""
      });

      setMessage("Parent added successfully!");
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="module">
      <h2>Parent Management</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Parent Name"
          value={form.name}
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

        <button type="submit">Add Parent</button>
      </form>

      <p className="message">{message}</p>

      <h3>Parent List</h3>

      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Parent Name</th>
            <th>Age</th>
            <th>Student</th>
          </tr>
        </thead>

        <tbody>
          {parents.map((item, index) => (
            <tr key={item._id || index}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.age}</td>
              <td>{item.student?.name || "Not assigned"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Parent;