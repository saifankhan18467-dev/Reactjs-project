import React from 'react';
import './Hero.css';// import the css file

const Hero = () => {
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1 className="hero-headline">Boost Your NPS and Never Miss<br />a call with conversational AI</h1>
        <p className="hero-description">Transform your automotive service center with Voice AI that answers every call, collects real feedback and boosts your NPS.</p>
        <div className="hero-call-to-action">
          <button className="book-demo-button">Book a Demo</button>
        </div>
        <div className="hero-attribution">
          <p className="attribution-text">Built by Saifan</p>
          <div className="rating">
         
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;