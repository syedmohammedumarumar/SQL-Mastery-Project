import React from 'react';
import { FolderOpen } from 'lucide-react';
import Button from '../Button';
import './EmptyState.css';

export const EmptyState = ({
  icon,
  title = 'No Data Found',
  description = 'There are no records available at this time. Try adding a new item or adjusting your filters.',
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  className = ''
}) => {
  return (
    <div className={`empty-state-wrapper ${className}`}>
      <div className="empty-state-icon-container">
        {icon || <FolderOpen size={32} />}
      </div>

      <h3 className="empty-state-title">{title}</h3>

      {description && <p className="empty-state-description">{description}</p>}

      {(actionLabel || secondaryActionLabel) && (
        <div className="empty-state-actions">
          {secondaryActionLabel && onSecondaryAction && (
            <Button variant="secondary" onClick={onSecondaryAction}>
              {secondaryActionLabel}
            </Button>
          )}

          {actionLabel && onAction && (
            <Button variant="primary" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
