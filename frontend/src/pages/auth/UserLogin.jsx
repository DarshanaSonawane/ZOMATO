import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/auth-shared.css";
import '../../styles/theme.css';
import axios from 'axios';
import Home from '../general/Home';
export default function UserLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();                        // ✅ was e.preventDeafult() (typo)
    setError("");

    const email    = e.target.email.value.trim();    // ✅ moved inside function
    const password = e.target.password.value;        // ✅ moved inside function

    if (!email || !password) {
      return setError("All fields are required.");
    }

    try {
      setLoading(true);
      await axios.post('http://localhost:5000/user/login', {
        email,
        password,                              // ✅ was not sending any data
      }, { withCredentials: true });           // ✅ so cookies get saved

      navigate("/");                           // ✅ redirect to Home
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
        <h1 className="auth-brand__title">Welcome back</h1>
        <p className="auth-brand__subtitle">Sign in to explore food around you</p>
      </div>

      {/* Card */}
      <div className="auth-card">
        <form className="auth-form" onSubmit={handleSubmit}>  {/* ✅ added onSubmit */}

          {/* Error Message */}
          {error && (
            <div style={{ color: "red", marginBottom: "var(--space-2)", fontSize: "0.875rem" }}>
              {error}
            </div>
          )}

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
                aria-label="Toggle password visibility"
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {/* Remember / Forgot */}
          <div className="form-meta">
            <label className="form-checkbox">
              <input type="checkbox" name="remember" />
              <span>Remember me</span>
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
            {loading ? "Signing in..." : "Sign In"}  {/* ✅ loading state */}
          </button>

          {/* Divider */}
          <div className="auth-divider">or continue with</div>

          {/* Google */}
          <button type="button" className="btn btn-outline">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908C16.658 14.253 17.64 11.945 17.64 9.205z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
              <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
        </form>
      </div>

      {/* Footer */}
      <p className="auth-footer">
        Don't have an account?{" "}
        <Link to="/user/signup">Sign up</Link>
        {" · "}
        <Link to="/foodpartner/login">Partner login</Link>
      </p>
    </div>
  );
}