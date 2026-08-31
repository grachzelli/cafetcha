import { Bell, ShoppingCart, UserRound } from "lucide-react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      {/* Logo */}
      <a href="#home" className="logo">
        <img
          src="/images/logo.png"
          alt="Cafétcha Logo"
          className="logo-image"
        />

        <span className="logo-name">Cafétcha</span>
      </a>

      {/* Center Navigation */}
      <nav className="navbar">
        <a href="#home" className="active">
          Home
        </a>

        <a href="#highlights">Highlights</a>

        <a href="#menu">Menu</a>

        <a href="#about">About Us</a>

        <a href="#contact">Contact</a>
      </nav>

      {/* Right Actions */}
      <div className="header-actions">
        {/* Notification */}
        <button className="icon-button" aria-label="Notifications">
          <Bell size={22} strokeWidth={1.8} />

          <span className="notification-dot"></span>
        </button>

        {/* Shopping Cart */}
        <button className="icon-button" aria-label="Shopping Cart">
          <ShoppingCart size={22} strokeWidth={1.8} />

          <span className="cart-count">0</span>
        </button>

        {/* Login / Sign Up */}
        <button className="login-button">
          <UserRound size={17} strokeWidth={1.8} />

          <span>Login / Sign Up</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
