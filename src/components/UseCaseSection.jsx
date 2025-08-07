import React from 'react';
import './UsecaseSection.css'; // Import the CSS file

const UsecaseStep = ({ icon, title, description }) => {
  return (
    <div className="usecase-step">
      <div className="usecase-icon">{icon}</div>
      <h3 className="usecase-step-title">{title}</h3>
      <p className="usecase-step-description">{description}</p>
    </div>
  );
};

const UsecaseSection = () => {
  return (
    <section className="usecase-section">
      <div className="usecase-header">
        <span className="usecase-label">Use Case</span>
        <h2 className="usecase-heading">Post service feedback collection and Analysis</h2>
      </div>
      <div className="usecase-steps-grid">
        <UsecaseStep
          icon="🔗"
          title="Connect your DMS"
          description="" // Description is empty in the image
        />
        <UsecaseStep
          icon="||||" // Representing sound waves
          title="Voice AI collects feedback"
          description="" // Description is empty in the image
        />
        <UsecaseStep
          icon="🔔"
          title="Quick on-call actions"
          description="" // Description is empty in the image
        />
        <UsecaseStep
          icon=" ⚙️" // Representing gears or connection
          title="Get real-time insights"
          description="" // Description is empty in the image
        />
      </div>
    </section>
  );
};

export default UsecaseSection;