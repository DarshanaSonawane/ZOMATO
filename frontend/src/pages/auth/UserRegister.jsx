import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';
import "../../styles/auth-shared.css";
import '../../styles/theme.css';

export default function UserRegister() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const name      = e.target.firstName.value.trim();
    const lastName  = e.target.lastName.value.trim();
    const email     = e.target.email.value.trim();
    const phone     = e.target.phone.value.trim();
    const password  = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    // Frontend validation
    if (!name || !lastName || !email || !phone || !password || !confirmPassword) {
      return setError("All fields are required.");
    }
    if (password.length < 8) {
      return setError("Password must be at least 8 characters.");
    }
    if (password !== confirmPassword) {
      return setError("Passwords do not match.");
    }

    try {
      setLoading(true);
      await axios.post("http://localhost:5000/user/signup", {
        name,
        lastName,
        email,
        password,
        phone,
      },
     { withCredentials: true });

     
      navigate("/user/login");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      {/* Brand */}
      <div className="auth-brand">
        <Link to="/" className="auth-brand__logo">
          <div className="auth-brand__icon">🍽</div>
          <span className="auth-brand__name">Zomato</span>
        </Link>
        <h1 className="auth-brand__title">Create your account</h1>
        <p className="auth-brand__subtitle">Join millions discovering great food near you</p>
      </div>

      {/* Card */}
      <div className="auth-card">
        <form className="auth-form" onSubmit={handleSubmit}>

          {/* Error Message */}
          {error && (
            <div className="form-error" style={{ color: "red", marginBottom: "var(--space-2)", fontSize: "0.875rem" }}>
              {error}
            </div>
          )}

          {/* Name Row */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="firstName">First Name</label>
              <div className="input-wrapper">
                <span className="input-icon">👤</span>
                <input
                  className="form-input"
                  type="text"
                  id="firstName"
                  name="firstName"
                  placeholder="John"
                  autoComplete="given-name"
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="lastName">Last Name</label>
              <div className="input-wrapper">
                <input
                  className="form-input"
                  type="text"
                  id="lastName"
                  name="lastName"
                  placeholder="Doe"
                  autoComplete="family-name"
                />
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <span className="input-icon">✉</span>
              <input
                className="form-input"
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                autoComplete="email"
              />
            </div>
          </div>

          {/* Phone */}
          <div className="form-group">
            <label className="form-label" htmlFor="phone">Phone Number</label>
            <div className="input-wrapper">
              <span className="input-icon">📱</span>
              <input
                className="form-input"
                type="tel"
                id="phone"
                name="phone"
                placeholder="+91 98765 43210"
                autoComplete="tel"
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="input-wrapper">
              <span className="input-icon">🔒</span>
              <input
                className="form-input"
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Min. 8 characters"
                autoComplete="new-password"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password"
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
            <div className="input-wrapper">
              <span className="input-icon">🔒</span>
              <input
                className="form-input"
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Re-enter password"
                autoComplete="new-password"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label="Toggle confirm password"
              >
                {showConfirmPassword ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary"
            style={{ marginTop: "var(--space-2)" }}
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p className="terms-note">
            By signing up you agree to our{" "}
            <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
          </p>
        </form>
      </div>

      {/* Footer */}
      <p className="auth-footer">
        Already have an account?{" "}
        <Link to="/user/login">Sign in</Link>
      </p>
    </div>
  );
}