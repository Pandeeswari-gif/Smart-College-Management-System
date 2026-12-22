
import React, { useEffect, useState } from "react";
import API_URL from "../services/api";

function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Clean up temporary preview URL
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handlePhoto = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
      setMessage("Please select a JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }

    setMessage("");
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const removePhoto = () => {
    setPhoto(null);
    setPreview("");

    const fileInput = document.getElementById("user-profile-photo");

    if (fileInput) {
      fileInput.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (password.length < 6) {
      setMessage("Password must have at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", name.trim());
      formData.append("email", email.trim().toLowerCase());
      formData.append("password", password);

      if (photo) {
        formData.append("profilePicture", photo);
      }

      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add user.");
      }

      setMessage("User added successfully!");

      setName("");
      setEmail("");
      setPassword("");
      setPhoto(null);
      setPreview("");

      e.target.reset();

    } catch (error) {
      console.error("Add User Error:", error);
      setMessage(error.message || "Unable to add user.");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-user-page">

      {/* PAGE HEADER */}
      <div className="add-user-header">
        <div>
          <span className="add-user-eyebrow">
            USER MANAGEMENT
          </span>

          <h1>Add New User</h1>

          <p>
            Create a user account and manage their profile information.
          </p>
        </div>

        <div className="add-user-header-icon">
          <span>+</span>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="add-user-layout">

        {/* LEFT INFORMATION CARD */}
        <div className="add-user-info-card">

          <div className="add-user-info-icon">
            <span>✦</span>
          </div>

          <h2>Build your campus community.</h2>

          <p>
            Add users to your SmartCampus platform and keep
            college information organized in one place.
          </p>

          <div className="add-user-info-divider" />

          <div className="add-user-info-item">
            <span>01</span>
            <div>
              <strong>Personal Details</strong>
              <small>Enter the user's basic information.</small>
            </div>
          </div>

          <div className="add-user-info-item">
            <span>02</span>
            <div>
              <strong>Profile Picture</strong>
              <small>Upload a professional profile image.</small>
            </div>
          </div>

          <div className="add-user-info-item">
            <span>03</span>
            <div>
              <strong>Account Security</strong>
              <small>Create a secure login password.</small>
            </div>
          </div>

        </div>

        {/* FORM CARD */}
        <div className="add-user-form-card">

          <div className="add-user-form-heading">
            <div>
              <h2>User Information</h2>
              <p>Complete the details below to create an account.</p>
            </div>

            <span className="add-user-required">
              * Required fields
            </span>
          </div>

          {message && (
            <div
              className={`add-user-alert ${
                message.includes("successfully")
                  ? "add-user-success"
                  : "add-user-error"
              }`}
            >
              <span>
                {message.includes("successfully") ? "✓" : "!"}
              </span>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* PROFILE UPLOAD */}
            <div className="add-user-photo-section">

              <div className="add-user-photo-preview">
                {preview ? (
                  <img src={preview} alt="Profile Preview" />
                ) : (
                  <div className="add-user-avatar-placeholder">
                    <span>👤</span>
                  </div>
                )}
              </div>

              <div className="add-user-photo-content">
                <h3>Profile Picture</h3>

                <p>
                  Upload a JPG, PNG or WEBP image.
                </p>

                <div className="add-user-photo-actions">
                  <label
                    htmlFor="user-profile-photo"
                    className="add-user-upload-btn"
                  >
                    Upload Photo
                  </label>

                  {preview && (
                    <button
                      type="button"
                      className="add-user-remove-photo"
                      onClick={removePhoto}
                    >
                      Remove
                    </button>
                  )}
                </div>

                <input
                  id="user-profile-photo"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhoto}
                  hidden
                />
              </div>

            </div>

            <div className="add-user-form-divider" />

            {/* NAME */}
            <div className="add-user-field">
              <label htmlFor="add-user-name">
                Full Name <span>*</span>
              </label>

              <input
                id="add-user-name"
                type="text"
                placeholder="Enter full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                required
              />
            </div>

            {/* EMAIL */}
            <div className="add-user-field">
              <label htmlFor="add-user-email">
                Email Address <span>*</span>
              </label>

              <input
                id="add-user-email"
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="add-user-field">
              <label htmlFor="add-user-password">
                Password <span>*</span>
              </label>

              <div className="add-user-password-wrapper">
                <input
                  id="add-user-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password (minimum 6 characters)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={6}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* SUBMIT */}
            <div className="add-user-form-footer">

              <p>
                <span>🔒</span>
                User information is submitted securely.
              </p>

              <button
                type="submit"
                className="add-user-submit-btn"
                disabled={loading}
              >
                {loading ? "Adding User..." : "Create User"}
                {!loading && <span>→</span>}
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default AddUser;
