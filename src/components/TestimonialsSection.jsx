import React from 'react';
import './TestimonialsSection.css';

const testimonials = [
  {
    name: "Priya Verma",
    title: "Customer Experience Manager",
    message: "Lokam’s Voice AI changed the way we engage with customers. Feedback collection is automated, consistent, and so insightful!",
    avatar: "https://i.pravatar.cc/150?u=priya", // Placeholder avatar
  },
  {
    name: "Rohit Sharma",
    title: "Operations Lead",
    message: "No more missed calls or unrecorded feedback. The Voice AI is smart, responsive and works great even in noisy environments.",
    avatar: "https://i.pravatar.cc/150?u=rohit",
  },
  {
    name: "Sneha Iyer",
    title: "Service Center Head",
    message: "We saw a 3X rise in post-service engagement. It’s like having an intelligent assistant taking care of every touchpoint.",
    avatar: "https://i.pravatar.cc/150?u=sneha",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="testimonials-section">
      <div className="testimonial-header">
        <h2>What Our Customers Are Saying</h2>
        <p>Trusted by automotive service leaders and customers across India.</p>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((testimonial, idx) => (
          <div className="testimonial-card" key={idx}>
            <img src={testimonial.avatar} alt={testimonial.name} className="avatar" />
            <p className="message">“{testimonial.message}”</p>
            <p className="name">{testimonial.name}</p>
            <p className="title">{testimonial.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;