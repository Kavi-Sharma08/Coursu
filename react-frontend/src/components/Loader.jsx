import React from 'react';
import '../styles/Loader.css';

const Loader = ({ variant = 'spinner' }) => {
  if (variant === 'skeleton') {
    return (
      <div className="loader-skeleton">
        <div className="spinner"></div>
      </div>
    );
  }

  if (variant === 'dots') {
    return (
      <div className="loader-dots">
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
      </div>
    );
  }

  return (
    <div className="loader-container">
      <div className="spinner"></div>
    </div>
  );
};

export default Loader;
