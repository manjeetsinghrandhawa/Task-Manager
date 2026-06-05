import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <main className="home">
        <section className="hero hero--landing">
          <div className="hero-content">
            <span className="hero-tag">Ops-ready task control</span>
            <h1>Plan the day. Ship the week.</h1>
            <p>
              Give your team a crisp, modern workspace for assigning,
              tracking, and completing every task without the chaos.
            </p>

            <div className="hero-actions">
              <Link
                to="/signup"
                className="btn btn-primary"
              >
                Start now
              </Link>
              <Link
                to="/login"
                className="btn btn-outline"
              >
                Sign in
              </Link>
            </div>

            <div className="hero-mini">
              <div className="mini-card">
                <span>Today</span>
                <strong>14 tasks</strong>
                <p>Across product and ops squads.</p>
              </div>
              <div className="mini-card">
                <span>On time</span>
                <strong>92%</strong>
                <p>Deadlines met this month.</p>
              </div>
              <div className="mini-card">
                <span>Focus</span>
                <strong>3 priorities</strong>
                <p>Only what matters this week.</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card main">
              <div className="visual-header">
                <span>Admin Board</span>
                <span className="pill">Live</span>
              </div>
              <div className="visual-body">
                <div className="visual-row">
                  <span className="dot pending" />
                  <div>
                    <strong>Launch sprint brief</strong>
                    <small>Due today · 3 owners</small>
                  </div>
                </div>
                <div className="visual-row">
                  <span className="dot in-progress" />
                  <div>
                    <strong>QA release build</strong>
                    <small>In progress · 5 tasks</small>
                  </div>
                </div>
                <div className="visual-row">
                  <span className="dot completed" />
                  <div>
                    <strong>Ops handoff checklist</strong>
                    <small>Completed · 2 hours ago</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="visual-card secondary">
              <h4>Employee Focus</h4>
              <p>Clear priorities with zero ambiguity.</p>
              <div className="progress">
                <span>Progress</span>
                <div className="bar">
                  <span className="bar-fill" />
                </div>
              </div>
            </div>

            <div className="visual-orbit" aria-hidden="true" />
          </div>
        </section>

        <section className="trust-row">
          <p>
            Built for teams that move fast and still want visibility.
          </p>
          <div className="trust-tags">
            <span>Operations</span>
            <span>Product</span>
            <span>Support</span>
            <span>HR</span>
          </div>
        </section>

        <section className="feature-grid feature-grid--landing">
          <article className="feature-card">
            <span className="feature-icon">01</span>
            <h3>Assign with context.</h3>
            <p>
              Add owners, timelines, and detail so handoffs never stall.
            </p>
          </article>
          <article className="feature-card">
            <span className="feature-icon">02</span>
            <h3>Track every status.</h3>
            <p>
              Move work from Pending to In Progress to Completed with
              clarity.
            </p>
          </article>
          <article className="feature-card">
            <span className="feature-icon">03</span>
            <h3>Protect the workflow.</h3>
            <p>
              Role-based access keeps Admin and Employee actions secure.
            </p>
          </article>
        </section>

        <section className="workflow workflow--landing">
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

        <section className="cta">
          <div className="cta-card">
            <div>
              <h2>Bring clarity to every shift.</h2>
              <p>
                Give your team a single home for priorities, progress,
                and accountability.
              </p>
            </div>
            <div className="cta-actions">
              <Link
                to="/signup"
                className="btn btn-primary"
              >
                Create account
              </Link>
              <Link
                to="/login"
                className="btn btn-outline"
              >
                Login
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;