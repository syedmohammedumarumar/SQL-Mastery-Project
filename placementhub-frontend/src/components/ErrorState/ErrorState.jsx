import React from 'react';
import { AlertCircle } from 'lucide-react';
import './ErrorState.css';
import Button from '../Button/Button';

const ErrorState = ({
  title = 'Something went wrong',
  description = 'An error occurred while loading this content. Please try again.',
  error,
  onRetry,
}) => {
  return (
    <div className="error-state-card animate-fade-in">
      <div className="error-state-content">
        <span className="error-state-icon">
          <AlertCircle size={48} />
        </span>
        <h3 className="error-state-title">{title}</h3>
        <p className="error-state-desc">{description}</p>
        
        {error && (
          <div className="error-state-details">
            <pre>{error.message || String(error)}</pre>
          </div>
        )}

        {onRetry && (
          <div className="error-state-action">
            <Button variant="outline" onClick={onRetry}>
              Try Again
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ErrorState;
