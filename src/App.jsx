import { useState } from "react";
import "./App.css";

function App() {
  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    console.log("Login attempt:", {
      role,
      email: e.target.email.value,
      password: e.target.password.value,
    });

    // Later:
    // Connect this to your backend authentication API.
  };

  return (
    <div className="login-page">

      {/* LEFT SECTION */}
      <div className="left-section">

        <div className="brand">
          <div className="brand-icon">K</div>
          <span>Katalyst</span>
        </div>

        <div className="hero-content">
          <p className="small-heading">STUDENT OUTREACH PLATFORM</p>

          <h1>
            Empowering the next
            <span> generation of women in STEM.</span>
          </h1>

          <p className="hero-description">
            Connect, apply, and track your journey with Katalyst.
            Building opportunities for young women to create
            successful careers in STEM.
          </p>

          <div className="stats">
            <div>
              <strong>5000+</strong>
              <span>Students Reached</span>
            </div>

            <div>
              <strong>100+</strong>
              <span>College Partners</span>
            </div>

            <div>
              <strong>10+</strong>
              <span>STEM Programs</span>
            </div>
          </div>
        </div>

        <div className="left-footer">
          © 2026 Katalyst • Empowering women through STEM
        </div>

      </div>


      {/* RIGHT SECTION */}
      <div className="right-section">

        <div className="login-card">

          <div className="mobile-brand">
            <div className="brand-icon">K</div>
            <span>Katalyst</span>
          </div>

          <div className="login-header">
            <h2>Welcome back</h2>
            <p>Sign in to continue to your account</p>
          </div>


          {/* ROLE SELECTOR */}
          <div className="role-selector">

            <button
              className={role === "student" ? "role active" : "role"}
              onClick={() => setRole("student")}
              type="button"
            >
              <div className="role-icon">🎓</div>

              <div>
                <strong>Student</strong>
                <small>Access your applications</small>
              </div>
            </button>


            <button
              className={role === "admin" ? "role active" : "role"}
              onClick={() => setRole("admin")}
              type="button"
            >
              <div className="role-icon">⚙️</div>

              <div>
                <strong>Admin</strong>
                <small>Manage outreach & applications</small>
              </div>
            </button>

          </div>


          {/* LOGIN FORM */}
          <form onSubmit={handleLogin}>

            <div className="input-group">
              <label>
                {role === "admin"
                  ? "Admin Email"
                  : "Student Email"}
              </label>

              <div className="input-wrapper">
                <span>✉</span>

                <input
                  type="email"
                  name="email"
                  placeholder={
                    role === "admin"
                      ? "admin@katalyst.org"
                      : "student@example.com"
                  }
                  required
                />
              </div>
            </div>


            <div className="input-group">
              <div className="password-label">
                <label>Password</label>

                <button
                  type="button"
                  className="forgot-password"
                >
                  Forgot password?
                </button>
              </div>

              <div className="input-wrapper">
                <span>🔒</span>

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "◉" : "◌"}
                </button>
              </div>
            </div>


            {role === "student" && (
              <div className="remember-row">
                <label>
                  <input type="checkbox" />
                  Remember me
                </label>
              </div>
            )}


            <button className="login-button" type="submit">
              Sign in as {role === "admin" ? "Admin" : "Student"}
              <span>→</span>
            </button>

          </form>


          {/* STUDENT SIGNUP */}
          {role === "student" && (
            <div className="signup">
              Don't have an account?
              <button type="button">
                Create account
              </button>
            </div>
          )}

          {role === "admin" && (
            <div className="admin-note">
              🔐 Admin access is restricted to authorized
              Katalyst team members.
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default App;