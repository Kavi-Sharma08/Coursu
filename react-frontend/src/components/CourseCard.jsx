import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import CourseBadge from './Badge';
import '../styles/CourseCard.css';

const CourseCard = ({ course, delayIndex = 0 }) => {
  const [matchWidth, setMatchWidth] = useState(0);

  useEffect(() => {
    // Animate the match bar after a delay
    const timer = setTimeout(() => {
      setMatchWidth(course.match);
    }, 100 + (delayIndex * 100));

    return () => clearTimeout(timer);
  }, [course.match, delayIndex]);

  const getMatchColor = (match) => {
    if (match >= 80) return 'var(--violet)';
    if (match >= 60) return 'var(--cyan)';
    return 'var(--text-muted)';
  };

  const getBadgeColor = (match) => {
    if (match >= 80) return 'violet'; // The AI Pick color
    if (match >= 60) return 'blue';
    return 'grey';
  };

  const handleLaunchUrl = (e) => {
    e.preventDefault();
    try {
      window.open(course.url, '_blank', 'noopener,noreferrer');
    } catch (error) {
      toast.error('Could not launch course URL');
    }
  };

  return (
    <div className="course-card">
      <div className="course-card-content">
        <div className="course-card-header">
          <CourseBadge text={course.platform} colorName="purple" />
          <CourseBadge 
            text={course.price} 
            colorName={course.price?.toLowerCase() === 'free' ? 'green' : 'grey'} 
          />
        </div>
        
        <h3 className="course-title" title={course.title}>
          {course.title}
        </h3>
        
        <p className="course-description" title={course.description}>
          {course.description}
        </p>

        <div className="course-match-section">
          <div className="match-header">
            <span className="match-label">Match</span>
            <CourseBadge 
              text={`${course.match}%`} 
              colorName={getBadgeColor(course.match)} 
            />
          </div>
          
          <div className="match-bar-bg">
            <div 
              className="match-bar-fill" 
              style={{ 
                width: `${matchWidth}%`,
                backgroundColor: getMatchColor(course.match)
              }}
            ></div>
          </div>
        </div>

        <button className="view-course-btn" onClick={handleLaunchUrl}>
          View Course
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
