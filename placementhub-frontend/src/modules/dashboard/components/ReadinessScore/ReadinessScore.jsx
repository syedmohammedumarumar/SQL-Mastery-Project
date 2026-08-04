import React from 'react';
import { Target, CheckCircle2, Circle } from 'lucide-react';
import './ReadinessScore.css';

const ReadinessScore = ({ score, checklist }) => {
  const displayScore = (score !== undefined && score !== null && !isNaN(score)) ? Number(score) : 78;

  // SVG circular properties
  const strokeWidth = 7;
  const radius = 42;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (displayScore / 100) * circumference;

  const defaultChecklist = [
    { label: 'Upload & Parse Resume', completed: true, points: 30 },
    { label: 'Link LinkedIn & GitHub', completed: true, points: 15 },
    { label: 'Complete Academic Profiles', completed: true, points: 20 },
    { label: 'Verify Email & Contact Details', completed: true, points: 13 },
    { label: 'Attempt First Mock Test', completed: false, points: 22 },
  ];

  const checklistItems = checklist || defaultChecklist;

  return (
    <div className="readiness-score-card">
      <div className="card-header-with-icon">
        <Target className="card-header-icon" size={20} />
        <h3 className="card-title-text">Readiness Score</h3>
      </div>

      <div className="score-meter-section">
        <div className="svg-container">
          <svg height="100" width="100" viewBox="0 0 100 100">
            <circle
              className="gauge-bg"
              stroke="#e2e8f0"
              fill="transparent"
              strokeWidth={strokeWidth}
              r={radius}
              cx="50"
              cy="50"
            />
            <circle
              className="gauge-progress"
              stroke="var(--primary, #4f46e5)"
              fill="transparent"
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference} ${circumference}`}
              style={{ strokeDashoffset }}
              strokeLinecap="round"
              r={radius}
              cx="50"
              cy="50"
            />
          </svg>
          <div className="score-text-wrapper">
            <span className="score-number">{displayScore}</span>
            <span className="score-total">/100</span>
          </div>
        </div>
        <div className="score-status">
          <span className="badge-status success">Highly Ready</span>
          <p className="status-tip">Complete mock test to reach 100%!</p>
        </div>
      </div>

      <hr className="card-divider" />

      <div className="checklist-section">
        <h4 className="checklist-title">Checklist</h4>
        <ul className="checklist-list">
          {checklistItems.map((item, idx) => (
            <li key={idx} className={`checklist-item ${item.completed ? 'completed' : ''}`}>
              <span className="checklist-status-icon">
                {item.completed ? (
                  <CheckCircle2 size={16} className="icon-success" />
                ) : (
                  <Circle size={16} className="icon-pending" />
                )}
              </span>
              <span className="checklist-label">{item.label}</span>
              <span className="checklist-points">+{item.points}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ReadinessScore;
