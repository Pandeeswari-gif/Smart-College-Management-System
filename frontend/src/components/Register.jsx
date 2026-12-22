
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student"
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (form.password.length < 8) {
      setMessage("Password must have at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          password: form.password,
          role: form.role
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Registration failed.");
        return;
      }

      navigate("/login", {
        state: {
          message: "Registration successful! Please login."
        }
      });

    } catch (error) {
      console.error("Registration Error:", error);

      setMessage(
        "Cannot connect to server. Please check whether backend is running."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      {/* Left Branding Section */}
      <section className="register-brand-panel">

        <div className="register-brand-content">

          <div className="register-logo">
            <span className="register-logo-icon">S</span>
            <span>SmartCampus</span>
          </div>

          <div className="register-brand-message">
            <span className="register-eyebrow">
              SMART COLLEGE MANAGEMENT
            </span>

            <h1>
              Start your
              <br />
              campus journey
              <br />
              <span>with us.</span>
            </h1>

            <p>
              Create your account and experience a smarter,
              simpler and more connected college environment.
            </p>

            <div className="register-feature-list">
              <div>
                <span>✓</span>
                Easy account registration
              </div>

              <div>
                <span>✓</span>
                Connected campus experience
              </div>

              <div>
                <span>✓</span>
                One platform for everyone
              </div>
            </div>
          </div>

          <div className="register-brand-footer">
            SMARTER CAMPUS. BETTER FUTURE.
          </div>

        </div>
      </section>

      {/* Right Registration Section */}
      <section className="register-form-panel">

        <div className="register-form-wrapper">

          <div className="register-mobile-logo">
            <span className="register-logo-icon">S</span>
            SmartCampus
          </div>

          <div className="register-heading">
            <span className="register-form-tag">
              GET STARTED
            </span>

            <h2>Create your account</h2>

            <p>
              Fill in your details to join SmartCampus.
            </p>
          </div>

          {message && (
            <div className="register-alert">
              <span>!</span>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="register-form">

            <div className="register-field">
              <label htmlFor="register-name">Full Name</label>

              <input
                id="register-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>

            <div className="register-field">
              <label htmlFor="register-email">Email Address</label>

              <input
                id="register-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="register-field">
              <label htmlFor="register-password">Password</label>

              <div className="register-password-wrapper">
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Minimum 8 characters"
                  value={form.password}
                  onChange={handleChange}
                  minLength={8}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="register-field">
              <label htmlFor="register-confirm-password">
                Confirm Password
              </label>

              <div className="register-password-wrapper">
                <input
                  id="register-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="register-field">
              <label htmlFor="register-role">Account Type</label>

              <select
                id="register-role"
                name="role"
                value={form.role}
                onChange={handleChange}
                required
              >
                <option value="student">Student</option>
                <option value="staff">Staff</option>
                <option value="parent">Parent</option>
              </select>
            </div>

            <button
              type="submit"
              className="register-submit-btn"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <span>→</span>}
            </button>

          </form>

          <div className="register-login-link">
            Already have an account?
            <Link to="/login"> Sign in</Link>
          </div>

          <div className="register-security-note">
            <span>🔒</span>
            Your account information is securely submitted.
          </div>

        </div>
      </section>

    </div>
  );
}

export default Register;
