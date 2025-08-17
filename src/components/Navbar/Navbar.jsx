import React, { useState } from "react";
import "./Navbar.css";
import Logo from "../../assets/MW.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-left">
        <img src={Logo} alt="MintWit" className="logo" />
      </div>

      {/* Hamburger (only visible on mobile) */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Menu */}
      <ul className={`navbar-menu ${menuOpen ? "show" : ""}`}>
        <li><a href="#">Home</a></li>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Our Services</a></li>
        <li><a href="#">Investor Zone</a></li>
        <li><a href="#">Career</a></li>
        <li><a href="#">Contact Us</a></li>

        {/* Sign In Button inside dropdown on mobile */}
        <button className="signin-btn">
          <span className="lock-icon">🔒</span>
          Sign In
          <span className="arrow-icon">▼</span>
        </button>
      </ul>
    </nav>
  );
}
