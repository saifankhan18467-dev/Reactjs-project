import React, { useState } from 'react';
import './Navbar.css'; // Make sure this file exists in the same directory

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const svgLogo = (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0L24 12L12 24L0 12L12 0Z" fill="#333333"/>
      <path d="M12 2L22 12L12 22L2 12L12 2Z" fill="#FFFFFF"/>
    </svg>
  );

  return (
    <nav className="navbar-container">
      <div className="navbar-logo">
        {svgLogo}
        <span className="logo-text">lokam</span>
      </div>

      {/* This is the clickable hamburger menu icon */}
      <div className="menu-toggle" onClick={toggleMenu}>
        <div className={isMenuOpen ? 'hamburger open' : 'hamburger'}></div>
      </div>

      {/* This is the menu that slides in/out */}
      <div className={isMenuOpen ? 'navbar-menu open' : 'navbar-menu'}>
        <ul className="navbar-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">Use Cases</a></li>
          <li><a href="#">Contact Us</a></li>
        </ul>
        <div className="navbar-actions">
          <button className="sign-up-btn">Sign Up</button>
          <button className="book-a-demo-btn">Book a Demo</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;