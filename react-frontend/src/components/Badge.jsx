import React from 'react';
import '../styles/Badge.css';

const CourseBadge = ({ text, colorName }) => {
  const getBadgeColorClass = () => {
    switch (colorName?.toLowerCase()) {
      case 'violet': return 'badge-violet';
      case 'blue': return 'badge-blue';
      case 'green': return 'badge-green';
      case 'purple': return 'badge-purple';
      case 'orange': return 'badge-orange';
      case 'red': return 'badge-red';
      case 'grey':
      default:
        return 'badge-grey';
    }
  };

  return (
    <div className={`course-badge ${getBadgeColorClass()}`}>
      {text}
    </div>
  );
};

export default CourseBadge;
