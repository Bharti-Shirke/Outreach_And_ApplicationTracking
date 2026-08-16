import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (role === "admin") {
      // Mock frontend credential validation
      if (email.trim() && password.trim()) {
        navigate("/admin/dashboard");
      } else {
        setErrorMsg("Please enter both email and password.");
      }
    } else {
      alert("Student portal is currently under development. Please log in as Admin.");
    }
  };

  return (
    <div className="login-page">

      {/* LEFT SIDE */}
      <section className="login-hero">

        <div className="login-brand">
          <div className="brand-logo">K</div>
          <span>Katalyst</span>
        </div>

        <div className="login-hero-content">

          <p className="eyebrow">
            STUDENT OUTREACH & APPLICATION TRACKING
          </p>

          <h1>
            Connecting
            <span>potential with opportunity.</span>
          </h1>

          <p className="hero-description">
            Katalyst empowers young women from low-income
            communities to discover and build careers in STEM.
          </p>

          <div className="hero-stats">

            <div>
              <strong>5,000+</strong>
              <span>Students reached</span>
            </div>

            <div>
              <strong>100+</strong>
              <span>Outreach events</span>
            </div>

            <div>
              <strong>10+</strong>
              <span>Partner colleges</span>
            </div>

          </div>

        </div>

        <p className="login-footer">
          Empowering women through STEM opportunities.
        </p>

      </section>


      {/* RIGHT SIDE */}
      <section className="login-form-section">

        <div className="login-card">

          <div className="mobile-brand">
            <div className="brand-logo">K</div>
            <span>Katalyst</span>
          </div>

          <div className="login-heading">
            <p className="login-small-title">
              WELCOME BACK
            </p>

            <h2>Sign in to Katalyst</h2>

            <p>
              Access your outreach and application journey.
            </p>
          </div>


          {/* ROLE */}
          <div className="role-selector">

            <button
              type="button"
              className={`role-card ${
                role === "student" ? "selected" : ""
              }`}
              onClick={() => setRole("student")}
            >
              <span className="role-icon">S</span>

              <span>
                <strong>Student</strong>
                <small>Track your application</small>
              </span>
            </button>


            <button
              type="button"
              className={`role-card ${
                role === "admin" ? "selected" : ""
              }`}
              onClick={() => setRole("admin")}
            >
              <span className="role-icon">A</span>

              <span>
                <strong>Admin</strong>
                <small>Manage outreach</small>
              </span>
            </button>

          </div>

          {errorMsg && (
            <div style={{ color: "#E85D75", fontSize: "12px", marginBottom: "15px", fontWeight: 700 }}>
              ⚠️ {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin}>

            <div className="form-group">

              <label>Email address</label>

              <div className="input-box">

                <span>✉</span>

                <input
                  type="email"
                  placeholder={
                    role === "admin"
                      ? "admin@katalyst.org"
                      : "student@example.com"
                  }
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />

              </div>

            </div>


            <div className="form-group">

              <div className="password-heading">

                <label>Password</label>

                <button
                  type="button"
                  onClick={() =>
                    alert("Password reset flow coming soon.")
                  }
                >
                  Forgot password?
                </button>

              </div>


              <div className="input-box">

                <span>◆</span>

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>


            <label className="remember">

              <input type="checkbox" />

              Remember me

            </label>


            <button
              className="login-button"
              type="submit"
            >
              Sign in as{" "}
              {role === "admin"
                ? "Admin"
                : "Student"}

              <span>→</span>
            </button>

          </form>


          <div className="login-note">

            <span>✓</span>

            <p>
              Your information is securely managed
              by the Katalyst team.
            </p>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Login;