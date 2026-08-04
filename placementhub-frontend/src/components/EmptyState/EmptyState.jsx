import React from 'react';
import './EmptyState.css';

const EmptyState = ({
  title = 'No Data Found',
  description = 'There is nothing to display here matching your criteria.',
  icon,
  action,
}) => {
  return (
    <div className="empty-state-card animate-fade-in-up">
      <div className="empty-state-content">
        {icon && (
          <div className="empty-state-icon-wrap">
            <div className="empty-state-icon-ring"></div>
            <span className="empty-state-icon animate-float">{icon}</span>
          </div>
        )}
        <div className="empty-state-text">
          <h3 className="empty-state-title">{title}</h3>
          <p className="empty-state-desc">{description}</p>
        </div>
        {action && <div className="empty-state-action">{action}</div>}
      </div>
    </div>
  );
};

export default EmptyState;
