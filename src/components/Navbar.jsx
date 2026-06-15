import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const favorites = useSelector(
    (state) => state.favorites.missions
  );

  const { toggleTheme } =
    useContext(ThemeContext);

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>🚀 Space Explorer</h2>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/missions">
          Missions
        </Link>

        <Link to="/favorites">
          Favorites ({favorites.length})
        </Link>

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/timeline">
          Timeline
        </Link>

        <Link to="/compare">
          Compare
        </Link>

        {user && (
          <Link to="/add-mission">
            Add Mission
          </Link>
        )}

        <button
          className="theme-btn"
          onClick={toggleTheme}
        >
          Theme
        </button>

        {!user ? (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        ) : (
          <>
            <span className="welcome-user">
              Welcome, {user.name}
            </span>

            <Link
              className="logout-btn"
              to="/logout"
            >
              Logout
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;