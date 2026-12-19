import React, { useEffect, useState } from "react";
import { getData, addData } from "../services/api";

function Department() {
  const [name, setName] = useState("");
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState("");

  const loadDepartments = async () => {
    try {
      const data = await getData("departments");
      setDepartments(Array.isArray(data) ? data : []);
    } catch (error) {
      setMessage(error.message);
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
      await addData("departments", { name });
      setName("");
      setMessage("Department added successfully!");
      loadDepartments();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="module">
      <h2>Department Management</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Department Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <button type="submit">Add Department</button>
      </form>

      <p className="message">{message}</p>

      <h3>Department List</h3>

      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Department Name</th>
          </tr>
        </thead>

        <tbody>
          {departments.map((department, index) => (
            <tr key={department._id || index}>
              <td>{index + 1}</td>
              <td>{department.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Department;