import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getRecommendations } from '../utils/api';
import Loader from '../components/Loader';
import '../styles/Recommend.css';

const INTEREST_CHIPS = [
  'Python', 'JavaScript', 'Machine Learning', 'Data Science',
  'Web Development', 'AI', 'Deep Learning', 'SQL',
  'React', 'Django', 'Cloud Computing', 'Cybersecurity'
];

const SKILL_LEVELS = [
  { id: 'beginner', title: 'Beginner', icon: '🌱', desc: 'New to this topic' },
  { id: 'intermediate', title: 'Intermediate', icon: '🚀', desc: 'Have some experience' },
  { id: 'advanced', title: 'Advanced', icon: '👑', desc: 'Looking for mastery' },
];

const Recommend = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedChips, setSelectedChips] = useState([]);
  const [skillLevel, setSkillLevel] = useState('beginner');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const toggleChip = (chip) => {
    setSelectedChips(prev => 
      prev.includes(chip) ? prev.filter(c => c !== chip) : [...prev, chip]
    );
    if (errorMsg) setErrorMsg(null);
  };

  const handleQueryChange = (e) => {
    setQuery(e.target.value);
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = async () => {
    const finalQueryTerms = [...selectedChips];
    const trimmedQuery = query.trim();
    if (trimmedQuery.length > 0) {
      finalQueryTerms.push(trimmedQuery);
    }

    if (finalQueryTerms.length === 0) {
      setErrorMsg('Please select at least one interest or type your own.');
      return;
    }

    const finalQueryStr = `${finalQueryTerms.join(', ')} (${skillLevel} level)`;
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const results = await getRecommendations(finalQueryStr);
      navigate('/results', {
        state: {
          results,
          searchQuery: finalQueryTerms.join(', ')
        }
      });
    } catch (error) {
      const msg = error.message || 'An error occurred while fetching recommendations.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="recommend-page">
      <div className="recommend-container">
        <h1 className="recommend-title">What do you want to learn?</h1>
        <p className="recommend-subtitle">Select your interests or type exactly what you're looking for.</p>
        
        <div className="recommend-card">
          <input 
            type="text" 
            className="query-input" 
            placeholder="e.g. Python, Machine Learning, Data Science"
            value={query}
            onChange={handleQueryChange}
          />
          
          <h3 className="section-label">Or choose popular topics</h3>
          <div className="chips-container">
            {INTEREST_CHIPS.map(chip => {
              const isSelected = selectedChips.includes(chip);
              return (
                <button 
                  key={chip} 
                  className={`chip ${isSelected ? 'selected' : ''}`}
                  onClick={() => toggleChip(chip)}
                >
                  {chip}
                </button>
              );
            })}
          </div>

          <h3 className="section-label">What is your skill level?</h3>
          <div className="skill-levels-container">
            {SKILL_LEVELS.map(level => {
              const isSelected = skillLevel === level.id;
              return (
                <div 
                  key={level.id} 
                  className={`skill-level-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSkillLevel(level.id)}
                >
                  <span className="skill-icon">{level.icon}</span>
                  <div className="skill-text">
                    <div className="skill-title">{level.title}</div>
                    <div className="skill-desc">{level.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {errorMsg && (
            <div className="error-container">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <span>{errorMsg}</span>
            </div>
          )}

          <button 
            className="submit-btn" 
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? <Loader variant="dots" /> : 'Get My Recommendations'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Recommend;
