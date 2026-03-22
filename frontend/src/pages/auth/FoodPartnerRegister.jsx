import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/auth-shared.css";
import '../../styles/theme.css';
import axios from 'axios';

export default function PartnerRegister() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const restaurantName  = e.target.restaurantName.value.trim();
    const ownerFirst      = e.target.ownerFirst.value.trim();
    const ownerLast       = e.target.ownerLast.value.trim();
    const email           = e.target.email.value.trim();
    const phone           = e.target.phone.value.trim();
    const address         = e.target.address.value.trim();
    const password        = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    // Validation
    if (!restaurantName || !ownerFirst || !ownerLast || !email || !phone || !address || !password || !confirmPassword) {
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
    
      await axios.post("http://localhost:5000/user/foodpartner/signup", {
  restaurantName,
  firstName: ownerFirst,    // ✅ was name: ownerFirst
  lastName: ownerLast,
  email,
  contactNumber: phone,     // ✅ was phone
  address,
  password,
}, { withCredentials: true });


      navigate("/");  // ✅ redirect to home after register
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
        <div className="partner-badge">🏪 Partner Program</div>
        <h1 className="auth-brand__title">List your restaurant</h1>
        <p className="auth-brand__subtitle">Reach millions of hungry customers every day</p>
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

          {/* Restaurant Name */}
          <div className="form-group">
            <label className="form-label" htmlFor="restaurantName">Restaurant Name</label>
            <div className="input-wrapper">
              <span className="input-icon">🏪</span>
              <input
                className="form-input"
                type="text"
                id="restaurantName"
                name="restaurantName"
                placeholder="e.g. The Spice Garden"
                autoComplete="organization"
              />
            </div>
          </div>

          {/* Owner Name Row */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="ownerFirst">Owner First Name</label>
              <div className="input-wrapper">
                <span className="input-icon">👤</span>
                <input
                  className="form-input"
                  type="text"
                  id="ownerFirst"
                  name="ownerFirst"
                  placeholder="First"
                  autoComplete="given-name"
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="ownerLast">Owner Last Name</label>
              <div className="input-wrapper">
                <input
                  className="form-input"
                  type="text"
                  id="ownerLast"
                  name="ownerLast"
                  placeholder="Last"
                  autoComplete="family-name"
                />
              </div>
            </div>
          </div>

          {/* Business Email */}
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

          {/* Phone */}
          <div className="form-group">
            <label className="form-label" htmlFor="phone">Contact Number</label>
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

          {/* Address */}
          <div className="form-group">
            <label className="form-label" htmlFor="address">Restaurant Address</label>
            <div className="input-wrapper">
              <span className="input-icon">📍</span>
              <input
                className="form-input"
                type="text"
                id="address"
                name="address"
                placeholder="Street, City, State"
                autoComplete="street-address"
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
                onClick={() => setShowPassword(!showPassword)}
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
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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
            {loading ? "Registering..." : "Register Restaurant"}
          </button>

          <p className="terms-note">
            By registering you agree to our{" "}
            <a href="#">Partner Terms</a> and <a href="#">Privacy Policy</a>
          </p>
        </form>
      </div>

      {/* Footer */}
      <p className="auth-footer">
        Already a partner?{" "}
        <Link to="/foodpartner/login">Sign in</Link>
        {" · "}
        <Link to="/user/login">Customer login</Link>
      </p>
    </div>
  );
}