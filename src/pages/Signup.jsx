import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/auth.css";

function Signup() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const getStrength = (val) => {
    let score = 0;

    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    return score;
  };

  const score = getStrength(password);

  const labels = ["", "Weak", "Fair", "Good", "Strong"];

  const colors = [
    "",
    "#e53e3e",
    "#dd6b20",
    "#3182ce",
    "#38a169",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirm) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Connect this to your backend.");
    }, 1000);
  };

  return (
    <main className="auth-wrapper auth-single">
      <section className="auth-right">
        <div className="auth-box">
          <h1 className="form-title">Create your account.</h1>

          <p className="form-sub">
            Get started with smarter energy insights and track every watt.
          </p>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="field-row">
              <div className="field">
                <label htmlFor="fname">First Name</label>
                <input
                  type="text"
                  id="fname"
                  placeholder="Enter your Name"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="lname">Last Name</label>
                <input
                  type="text"
                  id="lname"
                  placeholder="Enter your Last Name"
                  required
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Minimum 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div className="strength-bar">
                <div
                  className="strength-fill"
                  style={{
                    width: `${score * 25}%`,
                    background: colors[score] || "#e5e5e5",
                  }}
                ></div>
              </div>

              <span
                className="strength-label"
                style={{ color: colors[score] }}
              >
                {labels[score]}
              </span>
            </div>

            <div className="field">
              <label htmlFor="confirm">Confirm Password</label>
              <input
                type="password"
                id="confirm"
                placeholder="Re-enter password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
            </div>

            <div className="check-row">
              <input type="checkbox" id="terms" required />
              <label htmlFor="terms">
                I agree to the <a href="#">Terms of Service</a>
              </label>
            </div>

            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="switch-link">
            Already have an account? <Link to="/login">Log In</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Signup;