
import React, { useState } from "react";

function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");

  const handlePhoto = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);

      if (photo) {
        formData.append("profilePicture", photo);
      }

      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5001/users", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add user");
      }

      setMessage("User added successfully!");

      setName("");
      setEmail("");
      setPassword("");
      setPhoto(null);
      setPreview("");

      e.target.reset();

    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={{
      maxWidth: "450px",
      margin: "40px auto",
      padding: "25px",
      background: "white",
      borderRadius: "12px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
    }}>

      <h2 style={{ textAlign: "center" }}>Add New User</h2>

      <form onSubmit={handleSubmit}>

        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <img
            src={preview || "https://placehold.co/120x120?text=Profile"}
            alt="Profile Preview"
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              objectFit: "cover"
            }}
          />

          <br /><br />

          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handlePhoto}
          />
        </div>

        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={inputStyle}
        />

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          style={inputStyle}
        />

        <button type="submit" style={buttonStyle}>
          Add User
        </button>

        {message && (
          <p style={{ textAlign: "center", marginTop: "15px" }}>
            {message}
          </p>
        )}

      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "8px 0 15px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  boxSizing: "border-box"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  background: "#4936a5",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "16px"
};

export default AddUser;
