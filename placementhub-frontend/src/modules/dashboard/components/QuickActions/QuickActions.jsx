import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileUp, BookOpen, Map, Calendar, Building, HelpCircle } from 'lucide-react';
import './QuickActions.css';

const actions = [
  {
    title: 'Upload Resume',
    description: 'Analyze resume & score readiness',
    icon: <FileUp size={24} />,
    color: '#3b82f6', // blue
    path: '/resume-analysis',
  },
  {
    title: 'Explore Roadmaps',
    description: 'Follow learning roadmaps',
    icon: <Map size={24} />,
    color: '#10b981', // emerald
    path: '/roadmaps/beginner',
  },
  {
    title: 'Browse Companies',
    description: 'Check active placement drives',
    icon: <Building size={24} />,
    color: '#8b5cf6', // purple
    path: '/companies',
  },
  {
    title: 'View Calendar',
    description: 'Keep track of upcoming deadlines',
    icon: <Calendar size={24} />,
    color: '#f59e0b', // amber
    path: '/calendar',
  },
  {
    title: 'Practice Mock Tests',
    description: 'Solve online test papers',
    icon: <BookOpen size={24} />,
    color: '#ec4899', // pink
    path: '/roadmaps/beginner', // can lead to roadmap resources or tests
  },
  {
    title: 'Ask Community',
    description: 'Discuss questions & experiences',
    icon: <HelpCircle size={24} />,
    color: '#06b6d4', // cyan
    path: '/discussions',
  },
];

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <div className="quick-actions-card">
      <h3 className="quick-actions-title">Quick Actions</h3>
      <div className="quick-actions-grid">
        {actions.map((action, idx) => (
          <button
            key={idx}
            className="quick-action-item"
            onClick={() => navigate(action.path)}
            style={{ '--action-color': action.color }}
          >
            <div className="quick-action-icon-wrapper" style={{ backgroundColor: `${action.color}15`, color: action.color }}>
              {action.icon}
            </div>
            <div className="quick-action-info">
              <h4 className="quick-action-name">{action.title}</h4>
              <p className="quick-action-desc">{action.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
