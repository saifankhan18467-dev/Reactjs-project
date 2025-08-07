import React from 'react';
import './SecuritySection.css';

const securityFeatures = [
  {
    title: "End-to-End Encryption",
    description: "All voice and data communications are securely encrypted to protect your customer's sensitive information from unauthorized access.",
  },
  {
    title: "Privacy Compliance",
    description: "Fully compliant with data privacy regulations to ensure your data and your customers' data are handled responsibly and securely.",
  },
  {
    title: "24/7 Reliability & Uptime Guarantee",
    description: "Our systems are monitored round-the-clock to ensure uninterrupted service availability and rapid incident response.",
  },
  {
    title: "No Data Sharing Without Consent",
    description: "We do not share your data with any third parties without explicit permission, ensuring complete control over your information.",
  },
];

const SecuritySection = () => {
  return (
    <section className="security-section">
      <div className="security-container">
        <h2>Your Data Security, Our Priority</h2>
        <p className="subheading">
          Robust, transparent, and reliable security features built to protect your business and customers.
        </p>
        <div className="security-grid">
          {securityFeatures.map((feature, idx) => (
            <div className="security-card" key={idx}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;