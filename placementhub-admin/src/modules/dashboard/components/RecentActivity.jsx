import React from 'react';
import { Activity } from 'lucide-react';
import './RecentActivity.css';

const mockActivities = [
  { id: 1, description: <><strong>Google Inc.</strong> placement drive registered — 42 students eligible</>, time: '2 minutes ago', color: 'var(--primary)' },
  { id: 2, description: <><strong>Priya Patel</strong> updated her resume and completed readiness checklist</>, time: '18 minutes ago', color: 'var(--success)' },
  { id: 3, description: <><strong>Interview Experience</strong> submitted by Rohan Mehta for Amazon SDE round</>, time: '45 minutes ago', color: 'var(--secondary)' },
  { id: 4, description: <><strong>Microsoft Campus Drive</strong> calendar event scheduled for Aug 15, 2026</>, time: '1 hour ago', color: 'var(--warning)' },
  { id: 5, description: <><strong>Discussion Post</strong> flagged for moderation — requires admin review</>, time: '2 hours ago', color: 'var(--danger)' },
  { id: 6, description: <><strong>DSA Roadmap Module</strong> published and visible to all students</>, time: '3 hours ago', color: 'var(--primary)' },
  { id: 7, description: <><strong>Infosys</strong> company profile updated with new package details (₹6.5 LPA)</>, time: '5 hours ago', color: 'var(--success)' },
  { id: 8, description: <><strong>Bulk Import</strong> of 85 new student records completed successfully</>, time: '8 hours ago', color: 'var(--secondary)' },
];

export const RecentActivity = () => {
  return (
    <div className="activity-feed-card">
      <div className="activity-feed-header">
        <span className="activity-feed-title">
          <Activity size={18} style={{ color: 'var(--primary)' }} />
          Recent Admin Activities
        </span>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Last 24 hours</span>
      </div>

      <div className="activity-feed-list">
        {mockActivities.length === 0 ? (
          <div className="activity-feed-empty">No recent activities</div>
        ) : (
          mockActivities.map((item) => (
            <div key={item.id} className="activity-item">
              <div className="activity-dot-wrapper">
                <div className="activity-dot" style={{ backgroundColor: item.color }} />
              </div>
              <div className="activity-content">
                <div className="activity-description">{item.description}</div>
                <div className="activity-time">{item.time}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentActivity;
