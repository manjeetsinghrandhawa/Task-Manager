import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isLoggedIn = Boolean(token);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="site-nav">
      <Link
        to="/"
        className="brand"
      >
        <span className="brand-mark" />
        Task Manager
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        {isLoggedIn && user?.role === "Admin" && (
          <Link to="/admin">Dashboard</Link>
        )}
        {isLoggedIn && user?.role === "Employee" && (
          <Link to="/employee">Dashboard</Link>
        )}
        {!isLoggedIn && <Link to="/login">Login</Link>}
        {!isLoggedIn && <Link to="/signup">Signup</Link>}
      </div>

      <div className="nav-actions">
        {isLoggedIn ? (
          <button
            type="button"
            className="nav-btn nav-btn-outline"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <>
            <Link
              to="/login"
              className="nav-btn nav-btn-outline"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="nav-btn nav-btn-solid"
            >
              Create Account
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;