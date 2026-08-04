import React from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import './Toast.css';

const icons = {
  success: <CheckCircle2 size={20} />,
  error: <AlertCircle size={20} />,
  warning: <AlertTriangle size={20} />,
  info: <Info size={20} />
};

export const Toast = ({ id, message, type = 'success', onClose }) => {
  return (
    <div className={`toast-item toast-${type}`}>
      <div className="toast-icon">{icons[type] || icons.info}</div>

      <div className="toast-content">{message}</div>

      {onClose && (
        <button
          type="button"
          className="toast-close-btn"
          onClick={() => onClose(id)}
          aria-label="Close notification"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export const ToastContainer = ({ notifications = [], onClose }) => {
  if (notifications.length === 0) return null;

  return (
    <div className="toast-container">
      {notifications.map((n) => (
        <Toast
          key={n.id}
          id={n.id}
          message={n.message}
          type={n.type}
          onClose={onClose}
        />
      ))}
    </div>
  );
};

export default Toast;
