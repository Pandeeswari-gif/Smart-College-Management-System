
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import API_URL from "../services/api";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState(
    location.state?.message || ""
  );

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email.trim() || !password) {
      setMessage("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password
        })
      });

      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error("Invalid server response");
      }

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      if (!data.token || !data.user) {
        throw new Error(
          "Login response is missing user information"
        );
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/departments", {
        replace: true
      });

    } catch (error) {
      console.error("Login Error:", error);

      if (error instanceof TypeError) {
        setMessage(
          "Cannot connect to server. Please check backend connection."
        );
      } else {
        setMessage(error.message || "Login failed.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-container">

        {/* Left Branding Section */}
        <div className="login-brand-panel">

          <div className="login-brand">
            <div className="login-brand-logo">S</div>
            <div>
              <h2>SmartCampus</h2>
              <span>COLLEGE MANAGEMENT SYSTEM</span>
            </div>
          </div>

          <div className="login-brand-content">
            <span className="login-brand-label">
              SMARTER CAMPUS. BETTER FUTURE.
            </span>

            <h1>
              Your Campus,
              <br />
              <span>Connected.</span>
            </h1>

            <p>
              A smarter way to manage students, faculty,
              departments and academic information in one place.
            </p>

            <div className="login-feature-list">

              <div className="login-feature">
                <span>✓</span>
                <p>Centralized college administration</p>
              </div>

              <div className="login-feature">
                <span>✓</span>
                <p>Easy student and staff management</p>
              </div>

              <div className="login-feature">
                <span>✓</span>
                <p>Organized academic information</p>
              </div>

            </div>
          </div>

          <div className="login-brand-footer">
            © 2026 SmartCampus. All rights reserved.
          </div>

          <div className="login-decoration login-decoration-one"></div>
          <div className="login-decoration login-decoration-two"></div>

        </div>

        {/* Right Login Section */}
        <div className="login-form-panel">

          <div className="login-form-content">

            <div className="login-mobile-brand">
              <div className="login-brand-logo">S</div>
              <h2>SmartCampus</h2>
            </div>

            <div className="login-welcome">
              <span>WELCOME BACK</span>
              <h1>Sign in to your account</h1>
              <p>
                Enter your credentials to access your campus dashboard.
              </p>
            </div>

            {message && (
              <div className="login-message" role="alert">
                <span>!</span>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">

              <div className="login-field">
                <label htmlFor="login-email">
                  Email Address
                </label>

                <div className="login-input-wrapper">
                  <span className="login-input-icon">✉</span>

                  <input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="login-field">
                <label htmlFor="login-password">
                  Password
                </label>

                <div className="login-input-wrapper">
                  <span className="login-input-icon">♙</span>

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? (
                  "Signing in..."
                ) : (
                  <>
                    Sign In <span>→</span>
                  </>
                )}
              </button>

            </form>

            <div className="login-register-link">
              <p>
                Don't have an account?
                <Link to="/register"> Create an account</Link>
              </p>
            </div>

            <div className="login-security-note">
              <span>♢</span>
              Your account information is protected.
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
