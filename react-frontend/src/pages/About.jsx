import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/About.css';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      <div className="about-container">
        <h1 className="about-title">About Coursu</h1>
        
        <p className="about-subtitle">
          Coursu is an AI-powered course recommendation engine designed to connect eager learners with precisely the right content across the web.
        </p>
        
        <div className="about-card">
          <div className="about-card-content">
            <h2 className="section-title">Our Mission</h2>
            <p className="section-text">
              The internet is flooded with online courses. Finding the right one is often overwhelming and time-consuming. Our mission is to cut through the noise. We use advanced machine learning to match your specific interests, current skill level, and format preferences with the highest quality courses available globally.
            </p>
            
            <h2 className="section-title">How the Technology Works</h2>
            <p className="section-text">
              Behind the scenes, natural language processing models extract keywords from your query and compute similarity scores against a vast dataset of top-rated courses from major platforms (Coursera, Udemy, edX, etc.). We rank the results dynamically so you only see what is relevant.
            </p>
          </div>
        </div>
        
        <div className="about-actions">
          <button className="try-btn" onClick={() => navigate('/recommend')}>
            Try it out now
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
