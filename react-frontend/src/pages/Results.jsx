import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import Loader from '../components/Loader';
import '../styles/Results.css';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [sortBy, setSortBy] = useState('match');
  const [filterPrice, setFilterPrice] = useState('All');

  useEffect(() => {
    if (!location.state || !location.state.results) {
      navigate('/recommend');
      return;
    }

    setSearchQuery(location.state.searchQuery || 'your interests');
    
    // Simulate short loading to show skeleton for polish effect
    const timer = setTimeout(() => {
      setCourses(location.state.results || []);
      setLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [location, navigate]);

  const sortedAndFilteredCourses = useMemo(() => {
    let filtered = courses.filter((c) => {
      if (filterPrice === 'All') return true;
      const isFree = c.price?.toLowerCase() === 'free';
      if (filterPrice === 'Free') return isFree;
      if (filterPrice === 'Paid') return !isFree;
      return true;
    });

    filtered.sort((a, b) => {
      if (sortBy === 'match') {
        return b.match - a.match;
      } else if (sortBy === 'freeFirst') {
        const aFree = a.price?.toLowerCase() === 'free';
        const bFree = b.price?.toLowerCase() === 'free';
        if (aFree && !bFree) return -1;
        if (!aFree && bFree) return 1;
        return b.match - a.match;
      }
      return 0; // default order
    });

    return filtered;
  }, [courses, sortBy, filterPrice]);

  if (loading) {
    return (
      <div className="results-page">
        <div className="results-header">
          <h1 className="results-title">Recommendations for: {searchQuery}</h1>
          <p className="results-subtitle">Analyzing best matches...</p>
        </div>
        <div className="skeleton-grid">
          <Loader variant="skeleton" />
          <Loader variant="skeleton" />
          <Loader variant="skeleton" />
        </div>
      </div>
    );
  }

  return (
    <div className="results-page">
      <div className="results-header">
        <h1 className="results-title">
          Recommendations for: <span className="highlighted-query">{searchQuery}</span>
        </h1>
        <p className="results-subtitle">
          Found {sortedAndFilteredCourses.length} top courses matching your profile.
        </p>

        <div className="controls-row">
          <div className="control-group">
            <span className="control-label">Sort by: </span>
            <select 
              className="control-select" 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="match">Most Relevant</option>
              <option value="freeFirst">Free First</option>
              <option value="default">Default Order</option>
            </select>
          </div>
          
          <div className="control-group">
            <span className="control-label">Filter by: </span>
            <select 
              className="control-select"
              value={filterPrice}
              onChange={(e) => setFilterPrice(e.target.value)}
            >
              <option value="All">All Costs</option>
              <option value="Free">Free Only</option>
              <option value="Paid">Paid Only</option>
            </select>
          </div>
        </div>
      </div>

      {sortedAndFilteredCourses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-emoji">🏜️</div>
          <h2 className="empty-title">No courses found</h2>
          <p className="empty-subtitle">We couldn't find any courses matching these filters.</p>
          <button className="btn-outline empty-action" onClick={() => navigate('/recommend')}>
            Try different interests
          </button>
        </div>
      ) : (
        <>
          <div className="results-grid">
            {sortedAndFilteredCourses.map((course, index) => (
              <CourseCard 
                key={`${course.url}-${index}`} 
                course={course} 
                delayIndex={index > 10 ? 10 : index} 
              />
            ))}
          </div>
          <div className="search-again-container">
            <button className="btn-outline search-again-btn" onClick={() => navigate('/recommend')}>
              Search Again
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Results;
