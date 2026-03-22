import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/auth-shared.css";
import '../../styles/theme.css';
import axios from 'axios';

export default function PartnerLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const email    = e.target.email.value.trim();
    const password = e.target.password.value;

    if (!email || !password) {
      return setError("All fields are required.");
    }

    try {
      setLoading(true);
      await axios.post("http://localhost:5000/user/foodpartner/login", {
        email,
        password,
      }, { withCredentials: true });

      navigate("/food/add");  // ✅ redirect to create food page
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password.");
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
        <div className="partner-badge">🏪 Partner Program</div>
        <h1 className="auth-brand__title">Partner sign in</h1>
        <p className="auth-brand__subtitle">Manage your menu, orders and earnings</p>
      </div>

      {/* Card */}
      <div className="auth-card">
        <form className="auth-form" onSubmit={handleSubmit}>

          {/* Error Message */}
          {error && (
            <div style={{ color: "red", marginBottom: "var(--space-2)", fontSize: "0.875rem" }}>
              {error}
            </div>
          )}

          {/* Email */}
          <div className="form-group">
            <label className="form-label" htmlFor="email">Business Email</label>
            <div className="input-wrapper">
              <span className="input-icon">✉</span>
              <input
                className="form-input"
                type="email"
                id="email"
                name="email"
                placeholder="restaurant@example.com"
                autoComplete="email"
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
                placeholder="Enter your password"
                autoComplete="current-password"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password"
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {/* Remember / Forgot */}
          <div className="form-meta">
            <label className="form-checkbox">
              <input type="checkbox" name="remember" />
              <span>Stay signed in</span>
            </label>
            <a href="#" className="form-meta__link">Forgot password?</a>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary"
            style={{ marginTop: "var(--space-2)" }}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In to Dashboard"}
          </button>
        </form>
      </div>

      {/* Footer */}
      <p className="auth-footer">
        New restaurant?{" "}
        <Link to="/foodpartner/signup">Register here</Link>
        {" · "}
        <Link to="/user/login">Customer login</Link>
      </p>
    </div>
  );
}