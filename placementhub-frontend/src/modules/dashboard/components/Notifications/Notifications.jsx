import React, { useState, useEffect } from 'react';
import { Bell, AlertCircle, Info, Calendar, X } from 'lucide-react';
import EmptyState from '../../../../components/EmptyState/EmptyState';
import './Notifications.css';

const Notifications = ({ initialAlerts }) => {
  const defaultAlerts = [
    {
      id: 1,
      type: 'critical',
      message: 'Microsoft drive registration closing in 12 hours. Ensure eligibility requirements match.',
      category: 'Placement Drive',
    },
    {
      id: 2,
      type: 'warning',
      message: 'Mock Interview with Alumni scheduled for Friday at 3:00 PM. Update your resume beforehand.',
      category: 'Interview Scheduler',
    },
    {
      id: 3,
      type: 'info',
      message: 'Pre-placement talk by Adobe starts tomorrow at 11:00 AM in the Seminar Hall.',
      category: 'Pre-Placement Talk',
    }
  ];

  const [alertsList, setAlertsList] = useState([]);

  useEffect(() => {
    setAlertsList(initialAlerts || defaultAlerts);
  }, [initialAlerts]);

  const handleDismiss = (id) => {
    setAlertsList(prev => prev.filter(alert => alert.id !== id));
  };

  const getIcon = (type) => {
    switch (type) {
      case 'critical':
        return <AlertCircle size={16} />;
      case 'warning':
        return <Calendar size={16} />;
      default:
        return <Info size={16} />;
    }
  };

  return (
    <div className="notifications-card">
      <div className="card-header-with-icon">
        <Bell className="card-header-icon" size={20} />
        <h3 className="card-title-text">Alerts & Notifications</h3>
      </div>

      <div className="notifications-list">
        {alertsList.length === 0 ? (
          <EmptyState
            title="All Caught Up!"
            description="No new alerts or notifications at the moment."
            icon="🔔"
          />
        ) : (
          alertsList.map((alert) => (
            <div key={alert.id} className={`notification-item type-${alert.type}`}>
              <div className="notification-icon-col">
                {getIcon(alert.type)}
              </div>
              <div className="notification-text-col">
                <div className="notification-meta">
                  <span className="notification-category">{alert.category}</span>
                </div>
                <p className="notification-message">{alert.message}</p>
              </div>
              <button 
                className="notification-dismiss-btn"
                onClick={() => handleDismiss(alert.id)}
                aria-label="Dismiss notification"
              >
                <X size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;
