import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FiShoppingCart, FiSearch, FiX, FiMoon, FiSun, FiShoppingBag } from "react-icons/fi";

export function Navbar({ searchText, setSearchText, setIsCartOpen, cartCount }) {
  // Access theme and toggleTheme function from ThemeContext
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Brand / Logo */}
        <div className="navbar-brand">
          <FiShoppingCart className="logo-icon" />
          <h1 className="brand-title">React Store</h1>
        </div>

        {/* Search Bar */}
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="search-input"
          />
          {searchText && (
            <button
              className="clear-search-btn"
              onClick={() => setSearchText("")}
              title="Clear search"
            >
              <FiX />
            </button>
          )}
        </div>

        {/* Action Buttons: Theme Toggle & Cart */}
        <div className="navbar-actions">
          {/* Light / Dark Mode Button */}
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            title={`Switch to ${theme === "light" ? "Dark" : "Light"} Mode`}
          >
            {theme === "light" ? (
              <>
                <FiMoon /> <span>Dark</span>
              </>
            ) : (
              <>
                <FiSun /> <span>Light</span>
              </>
            )}
          </button>

          {/* Cart Drawer Trigger Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="cart-btn"
            title="Open Shopping Cart"
          >
            <FiShoppingBag className="cart-icon" />
            <span className="cart-text">Cart</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
