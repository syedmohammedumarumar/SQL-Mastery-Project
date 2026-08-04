import React from 'react';
import { History, Briefcase, FileCode, CheckCircle, Award } from 'lucide-react';
import EmptyState from '../../../../components/EmptyState/EmptyState';
import './RecentActivity.css';

const RecentActivity = ({ activities }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'application':
        return <Briefcase size={14} />;
      case 'test':
        return <Award size={14} />;
      case 'profile':
        return <FileCode size={14} />;
      case 'roadmap':
        return <CheckCircle size={14} />;
      default:
        return <History size={14} />;
    }
  };

  const defaultActivities = [
    {
      title: "Application Status Update",
      desc: "Google application status shifted to 'Technical Round 1 Scheduled'",
      time: "2 hours ago",
      type: "application",
      color: "#3b82f6",
    },
    {
      title: "Mock Test Completed",
      desc: "You scored 88% in Mock Test #4 (Data Structures)",
      time: "Yesterday, 4:30 PM",
      type: "test",
      color: "#10b981",
    },
    {
      title: "Resume Parsed",
      desc: "New resume successfully parsed, readiness score bumped by +5 pts",
      time: "2 days ago",
      type: "profile",
      color: "#8b5cf6",
    },
    {
      title: "Roadmap Milestone",
      desc: "Completed 'Advanced Dynamic Programming' module",
      time: "3 days ago",
      type: "roadmap",
      color: "#eab308",
    }
  ];

  const list = activities || defaultActivities;

  return (
    <div className="recent-activity-card">
      <div className="card-header-with-icon">
        <History className="card-header-icon" size={20} />
        <h3 className="card-title-text">Recent Activity</h3>
      </div>
      
      <div className="timeline-container">
        {list.length === 0 ? (
          <EmptyState
            title="No Recent Activity"
            description="Your preparation milestones and status updates will show up here."
            icon="⏰"
          />
        ) : (
          list.map((activity, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-badge-wrapper">
                <div 
                  className="timeline-badge"
                  style={{ backgroundColor: `${activity.color}15`, color: activity.color, borderColor: activity.color }}
                >
                  {getIcon(activity.type)}
                </div>
                {index !== list.length - 1 && <div className="timeline-line"></div>}
              </div>
              
              <div className="timeline-content">
                <div className="timeline-header">
                  <h4 className="timeline-title">{activity.title}</h4>
                  <span className="timeline-time">{activity.time}</span>
                </div>
                <p className="timeline-desc">{activity.desc}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentActivity;
