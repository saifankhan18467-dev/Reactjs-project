import React from 'react';
import './Navbar.css'; // Import the CSS file
import myImage from './lokam.jpg';
const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="navbar-logo">

        {/* Placeholder Logo */}
<img src="lokam.jpg"/>
        <div className="text-2xl font-bold text-blue-600">Lokam.AI</div>

      </div>
      <div className="navbar-links">
        <a href="#features" className="navbar-link">Features</a>
        <a href="#how-it-works" className="navbar-link">How It Works</a>
        <a href="#pricing" className="navbar-link">Pricing</a>
        <a href="#contact" className="navbar-link">Contact</a>
      </div>
      <button className="navbar-button">
        Get Started
      </button>
    </nav>
  );
};

export default Navbar;