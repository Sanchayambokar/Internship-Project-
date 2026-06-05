import { Link } from "react-router-dom";
import "../styles/Landing.css";

function LandingPage() {
  return (
    <>
      {/* Animated Background */}
      <div className="grid-bg"></div>
      <div className="glow-orb orb1"></div>
      <div className="glow-orb orb2"></div>

      {/* NAVBAR */}
      <nav className="nav">
        <div className="logo">
          <span className="bolt">⚡</span> EnergyTrack
        </div>

        <div className="nav-links">
          <Link to="/login" className="btn-ghost">
            Log In
          </Link>

          <Link to="/signup" className="btn-primary">
            Sign Up
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-tag">Smart Energy Intelligence</div>

        <h1 className="hero-title">
          Know Every
          <br />
          <span className="accent">Watt</span> You Use
        </h1>

        <p className="hero-sub">
          Monitor, analyse, and slash your electricity bills.
          <br />
          Real-time appliance tracking powered by AI.
        </p>

        <div className="hero-cta">
          <Link to="/signup" className="btn-primary btn-lg">
            Start Analysing Free
          </Link>

          <Link to="/login" className="btn-outline btn-lg">
            Sign In
          </Link>
        </div>

        {/* Stats */}
        <div className="stats-bar">
          <div className="stat">
            <span className="stat-num">38%</span>
            <span className="stat-label">
              Avg. Bill Reduction
            </span>
          </div>

          <div className="divider"></div>

          <div className="stat">
            <span className="stat-num">120+</span>
            <span className="stat-label">
              Appliance Profiles
            </span>
          </div>

          <div className="divider"></div>

          <div className="stat">
            <span className="stat-num">24/7</span>
            <span className="stat-label">
              Live Monitoring
            </span>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2 className="section-title">
          Everything You Need to{" "}
          <span className="accent">
            Cut Costs
          </span>
        </h2>

        <div className="cards">

          <div className="card">
            <div className="card-icon">🔌</div>
            <h3>Appliance Tracking</h3>
            <p>
              Identify which devices consume the
              most power with per-appliance
              breakdowns and usage timelines.
            </p>
          </div>

          <div className="card">
            <div className="card-icon">📊</div>
            <h3>Usage Analytics</h3>
            <p>
              Daily, weekly, and monthly charts
              reveal patterns in your consumption.
            </p>
          </div>

          <div className="card">
            <div className="card-icon">🤖</div>
            <h3>AI Recommendations</h3>
            <p>
              Get personalised tips on when to run
              appliances and which to replace.
            </p>
          </div>

          <div className="card">
            <div className="card-icon">⚠️</div>
            <h3>Spike Alerts</h3>
            <p>
              Instant notifications when usage
              spikes and costs increase.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <h2>
          Ready to take control of your energy?
        </h2>

        <Link to="/signup" className="btn-primary btn-lg">
          Create Free Account →
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <span className="bolt">⚡</span>
        VoltIQ © 2026 |{" "}
        <Link to="/login">Login</Link> |{" "}
        <Link to="/signup">Sign Up</Link>
      </footer>
    </>
  );
}

export default LandingPage;