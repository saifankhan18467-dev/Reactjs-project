import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UseCaseSection from './components/UseCaseSection';
import FeedbackSection from './components/FeedbackSection';
import SecuritySection from './components/SecuritySection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <UseCaseSection />
      <FeedbackSection />
      <SecuritySection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
export default App;
