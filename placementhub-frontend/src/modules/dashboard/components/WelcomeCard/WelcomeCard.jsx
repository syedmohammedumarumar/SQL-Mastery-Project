import React from 'react';
import { useAuth } from '../../../../hooks/useAuth';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './WelcomeCard.css';

const WelcomeCard = () => {
  const { user } = useAuth();
  
  // Format current date
  const formatDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString(undefined, options);
  };

  return (
    <div className="welcome-card animate-fade-in">
      <div className="welcome-card-content">
        <div className="welcome-card-header">
          <span className="welcome-date">{formatDate()}</span>
          <span className="welcome-badge">
            <Sparkles size={14} /> Phase 3 Active
          </span>
        </div>
        
        <h1 className="welcome-greeting">
          Welcome back, {user?.name || 'Demo Student'}! 👋
        </h1>
        <p className="welcome-subtitle">
          Your preparation is on track. You have 3 upcoming mock tests this week and 2 company deadlines approaching.
        </p>

        <div className="profile-completion-section">
          <div className="profile-completion-header">
            <span className="profile-completion-label">Profile Completeness</span>
            <span className="profile-completion-value">85%</span>
          </div>
          <div className="profile-completion-bar-container">
            <div className="profile-completion-bar" style={{ width: '85%' }}></div>
          </div>
        </div>

        <div className="welcome-actions">
          <Link to="/profile" className="welcome-btn welcome-btn-primary">
            Complete Profile <ArrowRight size={16} />
          </Link>
        </div>
      </div>
      <div className="welcome-card-illustration">
        <div className="illustration-circle circle-1"></div>
        <div className="illustration-circle circle-2"></div>
        <div className="illustration-graphic">🎓</div>
      </div>
    </div>
  );
};

export default WelcomeCard;
