import React from 'react';
import { Calendar, ChevronRight } from 'lucide-react';
import './ExperienceCard.css';

const ExperienceCard = ({ experience = {}, onViewDetails }) => {
  const {
    studentName = 'Student',
    avatar = '👨‍💻',
    companyName = 'Company',
    role = 'Software Development Engineer',
    verdict = 'Selected',
    difficulty = 'Medium',
    date = '2026-07-15',
    cgpa = '8.5',
    experience: experienceText = ''
  } = experience;

  const getVerdictClass = (v) => {
    switch (v?.toLowerCase()) {
      case 'offered':
      case 'selected':
        return 'verdict-selected';
      case 'rejected':
        return 'verdict-rejected';
      default:
        return 'verdict-pending';
    }
  };

  const getDifficultyClass = (d) => {
    switch (d?.toLowerCase()) {
      case 'easy':
        return 'diff-easy';
      case 'medium':
        return 'diff-medium';
      case 'hard':
        return 'diff-hard';
      default:
        return '';
    }
  };

  return (
    <div className="experience-card glass fade-up" onClick={() => onViewDetails(experience)}>
      <div className="experience-card-header">
        <div className="student-profile-info">
          <div className="student-avatar">{avatar || '👨‍💻'}</div>
          <div>
            <h3 className="student-name">{studentName}</h3>
            <p className="student-cgpa">CGPA: {cgpa}</p>
          </div>
        </div>
        <div className="verdict-difficulty-tags">
          {(experience.status === 'Pending' || experience.status === 'Pending Review') ? (
            <span className="badge verdict-badge verdict-pending" style={{ backgroundColor: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b', border: '1px solid rgba(245, 158, 11, 0.4)' }}>
              ⏳ Pending Approval
            </span>
          ) : (
            <span className={`badge verdict-badge ${getVerdictClass(verdict)}`}>
              {verdict}
            </span>
          )}
          <span className={`badge difficulty-badge ${getDifficultyClass(difficulty)}`}>
            {difficulty}
          </span>
        </div>
      </div>

      <div className="experience-card-body">
        <div className="company-role-info">
          <span className="company-tag">{companyName}</span>
          <span className="role-text">{role}</span>
        </div>

        <p className="experience-snippet">
          {(experienceText || '').slice(0, 150)}{experienceText && experienceText.length > 150 ? '...' : ''}
        </p>
      </div>

      <div className="experience-card-footer">
        <div className="experience-date">
          <Calendar size={14} />
          <span>{date}</span>
        </div>
        <button className="expand-btn" onClick={(e) => { e.stopPropagation(); onViewDetails(experience); }}>
          <span>View Details</span> <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default ExperienceCard;
