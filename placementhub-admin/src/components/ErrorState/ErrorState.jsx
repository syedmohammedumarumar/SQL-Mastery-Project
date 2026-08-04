import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import Button from '../Button';
import './ErrorState.css';

export const ErrorState = ({
  title = 'Something Went Wrong',
  message = 'An unexpected error occurred while processing your request. Please try again or contact system support.',
  errorCode,
  onRetry,
  retryLabel = 'Try Again',
  className = ''
}) => {
  return (
    <div className={`error-state-wrapper ${className}`}>
      <div className="error-state-icon-container">
        <AlertTriangle size={32} />
      </div>

      {errorCode && <span className="error-state-code">ERROR {errorCode}</span>}

      <h3 className="error-state-title">{title}</h3>

      <p className="error-state-message">{message}</p>

      {onRetry && (
        <Button
          variant="danger"
          leftIcon={<RefreshCw size={16} />}
          onClick={onRetry}
        >
          {retryLabel}
        </Button>
      )}
    </div>
  );
};

export default ErrorState;
