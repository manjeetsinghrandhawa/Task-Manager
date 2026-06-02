import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

function Template({
  title,
  description1,
  description2,
  image,
  formType,
}) {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-left">
          <span className="auth-kicker">Welcome to Task Manager</span>
          <h1>{title}</h1>
          <p>
            {description1}
            <br />
            <strong>{description2}</strong>
          </p>

          {formType === "login" ? (
            <LoginForm />
          ) : (
            <SignupForm />
          )}
        </div>

        <div className="auth-right">
          <div className="auth-image">
            <img
              src={image}
              alt="authentication"
            />
          </div>
          <div className="auth-highlight">
            <h4>Stay on top of every task.</h4>
            <p>
              Get clear visibility and keep your team aligned from one
              place.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Template;