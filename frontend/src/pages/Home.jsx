import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <main className="home">
        <section className="hero">
          <div className="hero-content">
            <span className="hero-badge">Smart Team Management</span>
            <h1>Turn task chaos into coordinated progress.</h1>
            <p>
              Assign work, track progress, and keep every employee aligned
              with a focused dashboard built for fast-moving teams.
            </p>

            <div className="hero-actions">
              <Link
                to="/signup"
                className="btn btn-primary"
              >
                Create Account
              </Link>
              <Link
                to="/login"
                className="btn btn-ghost"
              >
                Login
              </Link>
            </div>

            <div className="hero-metrics">
              <div>
                <h4>Secure</h4>
                <p>JWT access for Admins and Employees.</p>
              </div>
              <div>
                <h4>Clear</h4>
                <p>See every task status at a glance.</p>
              </div>
              <div>
                <h4>Fast</h4>
                <p>Assign tasks in seconds, not minutes.</p>
              </div>
            </div>
          </div>

          <div className="hero-cards">
            <div className="info-card">
              <h3>Admin Command Center</h3>
              <p>
                Create tasks, set due dates, and distribute work with
                instant visibility across teams.
              </p>
            </div>
            <div className="info-card highlight">
              <h3>Employee Workspace</h3>
              <p>
                One dashboard for priorities, updates, and delivery
                status.
              </p>
            </div>
            <div className="info-card">
              <h3>Live Progress</h3>
              <p>
                Keep momentum with real-time task tracking and updates.
              </p>
            </div>
          </div>
        </section>

        <section className="feature-grid">
          <article>
            <span className="feature-label">Task Assignment</span>
            <h3>Assign work with confidence.</h3>
            <p>
              Set owners, timelines, and descriptions so everyone knows
              what success looks like.
            </p>
          </article>
          <article>
            <span className="feature-label">Status Tracking</span>
            <h3>Know what is done and what is next.</h3>
            <p>
              Move tasks from Pending to In Progress to Completed with
              clear ownership.
            </p>
          </article>
          <article>
            <span className="feature-label">Security</span>
            <h3>Role-based access that scales.</h3>
            <p>
              Built-in authentication keeps Admin and Employee workflows
              clean and secure.
            </p>
          </article>
        </section>

        <section className="workflow">
          <div className="workflow-heading">
            <h2>How it works</h2>
            <p>
              Launch the system in minutes and guide teams through a
              structured workflow.
            </p>
          </div>
          <div className="workflow-steps">
            <div>
              <span>01</span>
              <h4>Sign Up</h4>
              <p>Create Admin or Employee accounts in seconds.</p>
            </div>
            <div>
              <span>02</span>
              <h4>Login</h4>
              <p>Authenticate securely with JWT tokens.</p>
            </div>
            <div>
              <span>03</span>
              <h4>Assign Tasks</h4>
              <p>Admins distribute tasks with clear deadlines.</p>
            </div>
            <div>
              <span>04</span>
              <h4>Track Progress</h4>
              <p>Employees update status until completion.</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;