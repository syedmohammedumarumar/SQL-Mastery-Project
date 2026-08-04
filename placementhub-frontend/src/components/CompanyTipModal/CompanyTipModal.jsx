import React from 'react';
import { X, Lightbulb, Target, BookOpen } from 'lucide-react';
import './CompanyTipModal.css';

const TIPS = {
  Google: [
    "Practice LeetCode Hard problems, especially graphs and dynamic programming.",
    "Study system design concepts: distributed systems, consistency, sharding.",
    "Review Google-specific behavioral questions (Googleyness and leadership).",
    "Solve at least 3 coding problems per day for 2 weeks before the interview.",
  ],
  Amazon: [
    "Master all 16 Amazon Leadership Principles. Use STAR format for every answer.",
    "Focus on coding challenges: arrays, strings, trees, and recursion.",
    "Study scalable system design patterns (SQS, DynamoDB, S3).",
    "Practice estimating system capacities (bandwidth, storage, QPS).",
  ],
  Microsoft: [
    "Brush up on Azure cloud fundamentals and cloud-native architecture.",
    "Review OOP principles and design patterns (Factory, Singleton, Observer).",
    "Practice whiteboard coding with a focus on clean, readable code.",
    "Prepare for culture-fit questions around growth mindset.",
  ],
  Meta: [
    "Improve your ML/AI fundamentals: regression, neural nets, transformers.",
    "Practice product sense questions: define metrics, identify trade-offs.",
    "Study graph problems. Social network graphs are frequently tested.",
    "Review A/B testing concepts and data-driven decision making.",
  ],
};

const DEFAULT_TIPS = [
  "Review your target company engineering blog for recent tech stack changes.",
  "Practice mock interviews with peers or on platforms like Pramp.",
  "Sharpen your communication and explain your thought process clearly.",
  "Study relevant data structures and algorithms for the role.",
];

const CompanyTipModal = ({ company, onClose }) => {
  const tips = TIPS[company.company] || DEFAULT_TIPS;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <Target size={20} className="modal-icon" />
            <h2 className="modal-title">{company.company} Interview Tips</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-score-bar">
          <span className="modal-score-label">Your Readiness Score</span>
          <div className="modal-progress-track">
            <div
              className="modal-progress-fill"
              style={{ width: company.score + "%" }}
            />
          </div>
          <span className="modal-score-value">{company.score}%</span>
        </div>

        <div className="modal-action-box">
          <BookOpen size={16} />
          <span>
            <strong>Priority Action:</strong> {company.action}
          </span>
        </div>

        <div className="modal-tips">
          <h3 className="modal-tips-heading">
            <Lightbulb size={16} /> Preparation Tips
          </h3>
          <ul className="modal-tips-list">
            {tips.map((tip, i) => (
              <li key={i} className="modal-tip-item">
                <span className="tip-index">{i + 1}</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-footer">
          <button className="modal-dismiss-btn" onClick={onClose}>
            Got it, lets go!
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompanyTipModal;
