import React from 'react';
import './Footer.css'; // Import the CSS file

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-title">Lokam.AI</h3>
          <p className="footer-text">
            Cutting-edge AI solutions to empower your business.
          </p>
        </div>
        <div className="footer-section">
          <h4 className="footer-subtitle">Quick Links</h4>
          <ul>
            <li><a href="#features" className="footer-link">Features</a></li>
            <li><a href="#how-it-works" className="footer-link">How It Works</a></li>
            <li><a href="#pricing" className="footer-link">Pricing</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4 className="footer-subtitle">Contact Us</h4>
          <ul>
            <li className="footer-text">Email: info@lokam.ai</li>
            <li className="footer-text">Phone: +1 (123) 456-7890</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4 className="footer-subtitle">Follow Us</h4>
          <ul>
            <li><a href="#" className="footer-link">Twitter</a></li>
            <li><a href="#" className="footer-link">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Lokam.AI. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;