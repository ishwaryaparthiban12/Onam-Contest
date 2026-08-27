import { Link } from "react-router-dom";

function Navbar({
  cartCount,
  wishlistCount,
  darkMode,
  setDarkMode
}) {

  return (
    <nav className="navbar">

      <div className="logo">
        🌼 Onam Sadhya
      </div>

      <div className="nav-links">

        <Link to="/">
          🏠 Home
        </Link>

        <Link to="/wishlist">
          ❤️ Wishlist ({wishlistCount})
        </Link>

        <Link to="/cart">
          🛒 Cart ({cartCount})
        </Link>

        <Link to="/orders">
          📜 Orders
        </Link>

        <button
          className="dark-button"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;