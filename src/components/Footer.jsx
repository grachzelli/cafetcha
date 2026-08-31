import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      {/* =========================
          BRAND
      ========================= */}

      <div className="footer-brand">
        <h2>Cafétcha</h2>

        <p>Craft your perfect cup, your way.</p>
      </div>

      {/* =========================
          LINKS
      ========================= */}

      <div className="footer-links">
        {/* QUICK LINKS */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#promos">Promos</a>
          <a href="#about">About Us</a>
        </div>

        {/* CUSTOMER SUPPORT */}
        <div className="footer-column">
          <h3>Customer Support</h3>

          <a href="#help">Help</a>
          <a href="#faqs">FAQs</a>
          <a href="#contact">Contact Us</a>
          <a href="#delivery">Delivery Info</a>
          <a href="#loyalty">Loyalty Card Info</a>
        </div>

        {/* OTHER LINKS */}
        <div className="footer-column">
          <h3>Other Links</h3>

          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms &amp; Conditions</a>
          <a href="#login">Staff/Admin Login</a>
        </div>
      </div>

      {/* =========================
          SOCIALS
      ========================= */}

      <div className="footer-socials">
        <a href="#instagram" className="footer-social" aria-label="Instagram">
          <img src="/images/instagram.png" alt="" />
        </a>

        <a href="#facebook" className="footer-social" aria-label="Facebook">
          <img src="/images/facebook.png" alt="" />
        </a>

        <a href="#messenger" className="footer-social" aria-label="Messenger">
          <img src="/images/messenger.png" alt="" />
        </a>
      </div>

      {/* =========================
          COPYRIGHT
      ========================= */}

      <div className="footer-bottom">
        <p>© 2026 Cafétcha. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
