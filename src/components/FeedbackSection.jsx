import React from 'react';
import './FeedbackSection.css';

const feedbackPoints = [
  {
    title: "Automated Post-Service Feedback",
    description: "Instantly engage customers through AI-powered voice calls after service appointments. Get high-quality, structured responses without lifting a finger.",
  },
  {
    title: "Sentiment Analysis & Categorization",
    description: "Know what your customers really feel. AI interprets tone and content to rank feedback — letting you prioritize issues and detect opportunities.",
  },
  {
    title: "Real-Time Notifications & Tasks",
    description: "Critical feedback alerts your team instantly. Tasks are auto-assigned or flagged—prevent escalations before they happen.",
  },
];

const FeedbackSection = () => {
  return (
    <section className="feedback-section">
      <div className="feedback-container">
        <h2>Smarter Feedback, Instantly Actionable</h2>
        <p className="subheading">Automated voice calls, real-time categorization, and actionable insights — all from one AI layer.</p>
        <div className="feedback-grid">
          {feedbackPoints.map((point, idx) => (
            <div className="feedback-card" key={idx}>
              <h3>{point.title}</h3>
              <p>{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeedbackSection;