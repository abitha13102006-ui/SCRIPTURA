import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";

function Navbar({
  reference,
  setReference,
  searchVerse,
}) {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div
        className="logo"
        onClick={() => navigate("/")}
        style={{ cursor: "pointer" }}
      >
        ✝ SCRIPTURA
      </div>

      {/* SEARCH BAR */}
      <div className="search-container">

        <input
          type="text"
          placeholder="Search Scripture..."
          value={reference}
          onChange={(e) => setReference(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              searchVerse();
            }
          }}
        />

        <button onClick={searchVerse}>
          Search
        </button>

      </div>

      {/* RIGHT SIDE */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "18px",
        }}
      >

        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Home
        </Link>

        {user ? (
          <>
            <Link
              to="/favorites"
              style={{
                color: "white",
                textDecoration: "none",
              }}
            >
              ⭐ Favorites
            </Link>

            <span>
              👋 {user.name}
            </span>

            <button
              onClick={handleLogout}
              style={{
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              style={{
                color: "white",
                textDecoration: "none",
              }}
            >
              Login
            </Link>

            <Link
              to="/register"
              style={{
                color: "white",
                textDecoration: "none",
              }}
            >
              Register
            </Link>
          </>
        )}

        <div className="profile">
          ⚙
        </div>

      </div>

    </nav>
  );
}

export default Navbar;