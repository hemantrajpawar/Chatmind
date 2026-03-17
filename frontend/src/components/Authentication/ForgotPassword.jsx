import { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(true);
  const [isDone, setIsDone] = useState(false);

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setIsValidEmail(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
  };

  const isSubmitDisabled = !email || !isValidEmail;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsDone(true);
  };

  return (
    <div className="forgot-container">
      <div className="forgot-panel">
        <svg className="forgot-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>

        <h1 className="forgot-title">Forgot your password?</h1>
        <p className="forgot-subtitle">No worries! Enter your email and we'll send you instructions to reset it.</p>

        {isDone && (
          <div className="forgot-success">
            Check your inbox! An email has been sent to your address.
          </div>
        )}

        <form className="forgot-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              className={`input-modern ${!isValidEmail ? "error" : ""}`}
              placeholder="Enter your email address"
            />
          </div>

          {!isValidEmail && (
            <span className="error-text">
              Please enter a valid email address.
            </span>
          )}

          <button
            type="submit"
            className="btn-premium submit-btn-premium"
            disabled={isSubmitDisabled}
          >
            Send Reset Instructions
          </button>

          <p className="forgot-cancel">
            <Link className="cancel-link" to="/">Back to Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;