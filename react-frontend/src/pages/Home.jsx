import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

const StatItem = ({ icon, number, label }) => (
  <div className="stat-item">
    <div className="stat-icon">{icon}</div>
    <div className="stat-number">{number}</div>
    <div className="stat-label">{label}</div>
  </div>
);

const FeatureCard = ({ icon, title, description }) => (
  <div className="feature-card">
    <div className="feature-icon-container">
      <span className="feature-icon">{icon}</span>
    </div>
    <h3 className="feature-title">{title}</h3>
    <p className="feature-description">{description}</p>
  </div>
);

const StepCard = ({ step, title, description }) => (
  <div className="step-card">
    <div className="step-number-container">
      <span className="step-number">{step}</span>
    </div>
    <h3 className="step-title">{title}</h3>
    <p className="step-description">{description}</p>
  </div>
);

const Home = () => {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    // In a real app this might scroll to features section
    // Simulated as per the flutter app
    alert('Scroll feature simulated');
  };

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            ✨ Powered by Machine Learning
          </div>
          <h1 className="hero-title">Find Your Perfect Course</h1>
          <p className="hero-subtitle">
            Coursu uses advanced artificial intelligence to analyze your interests, skill level, and goals to recommend the absolute best learning paths for you across the web.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => navigate('/recommend')}>
              Get Recommendations →
            </button>
            <button className="btn-outline" onClick={handleLearnMore}>
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats-section">
        <div className="stats-container">
          <StatItem icon="📚" number="1000+" label="Courses" />
          <StatItem icon="🗂️" number="15+" label="Categories" />
          <StatItem icon="🧠" number="AI" label="ML Powered" />
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">
        <h2 className="section-heading">Why Coursu?</h2>
        <div className="features-grid">
          <FeatureCard 
            icon="🎯" 
            title="Smart Matching" 
            description="Our machine learning model analyzes thousands of data points to find courses that exactly match your query."
          />
          <FeatureCard 
            icon="👤" 
            title="Personalized" 
            description="We tailor recommendations based on your unique interests and your current skill level, so you never waste time."
          />
          <FeatureCard 
            icon="💸" 
            title="Free & Paid" 
            description="Filter exactly what you want. We scan platforms worldwide to bring you the best free and paid resources."
          />
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="how-it-works-section">
        <h2 className="section-heading">How It Works</h2>
        <div className="steps-grid">
          <StepCard 
            step="1" 
            title="Enter Your Interests" 
            description="Tell us what you want to learn, from Python to Photoshop."
          />
          <StepCard 
            step="2" 
            title="AI Analyzes Needs" 
            description="Our recommendation engine maps your query against thousands of courses."
          />
          <StepCard 
            step="3" 
            title="Get Perfect Matches" 
            description="Review your customized list of the industry's best courses."
          />
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <h2 className="cta-title">Ready to accelerate your career?</h2>
        <button className="btn-cta" onClick={() => navigate('/recommend')}>
          Start Now
        </button>
      </section>
    </div>
  );
};

export default Home;
