import React, { useState, useEffect } from 'react';
import { Target, Award, Flame, CheckCircle, TrendingUp } from 'lucide-react';
import roadmapService from '../../services/roadmapService';
import './ProgressTrackerView.css';

const ProgressTrackerView = () => {
  const [progressStats, setProgressStats] = useState({ completedCount: 0, total: 0, percentage: 0, categoryStats: {} });
  const [milestones, setMilestones] = useState([]);
  const [completedSteps, setCompletedSteps] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const beginnerData = await roadmapService.getBeginnerRoadmap();
      const savedSteps = roadmapService.getCompletedSteps();
      const stats = roadmapService.getOverallProgress();

      setMilestones(beginnerData);
      setCompletedSteps(savedSteps);
      setProgressStats(stats);
    };
    fetchData();
  }, []);

  const handleToggleStep = (stepId) => {
    const updated = roadmapService.toggleStepCompletion(stepId);
    setCompletedSteps(updated);
    setProgressStats(roadmapService.getOverallProgress());
  };

  const categories = Object.keys(progressStats.categoryStats || {});

  return (
    <div className="progress-tracker-container fade-in">
      {/* Learning Statistics Summary Widgets */}
      <div className="stats-summary-grid">
        <div className="stat-widget-card">
          <div className="stat-widget-icon blue">
            <Target size={24} />
          </div>
          <div>
            <div className="stat-widget-val">{progressStats.percentage}%</div>
            <div className="stat-widget-label">Overall Readiness</div>
          </div>
        </div>

        <div className="stat-widget-card">
          <div className="stat-widget-icon green">
            <CheckCircle size={24} />
          </div>
          <div>
            <div className="stat-widget-val">{progressStats.completedCount} / {progressStats.total}</div>
            <div className="stat-widget-label">Topics Mastered</div>
          </div>
        </div>

        <div className="stat-widget-card">
          <div className="stat-widget-icon amber">
            <Flame size={24} />
          </div>
          <div>
            <div className="stat-widget-val">12 Days</div>
            <div className="stat-widget-label">Current Streak</div>
          </div>
        </div>

        <div className="stat-widget-card">
          <div className="stat-widget-icon purple">
            <Award size={24} />
          </div>
          <div>
            <div className="stat-widget-val">High</div>
            <div className="stat-widget-label">Preparation Level</div>
          </div>
        </div>
      </div>

      {/* Category Breakdown Progress Bars */}
      <div className="category-breakdown-section">
        <h3>Category Completion Breakdown</h3>
        <div className="category-bars-grid">
          {categories.map((cat) => {
            const catData = progressStats.categoryStats[cat];
            const pct = catData.total > 0 ? Math.round((catData.completed / catData.total) * 100) : 0;

            return (
              <div key={cat} className="cat-progress-card">
                <div className="cat-card-header">
                  <span className="cat-title">{cat}</span>
                  <span className="cat-pct">{pct}%</span>
                </div>
                <div className="progress-track" style={{ height: 6 }}>
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.4rem' }}>
                  {catData.completed} of {catData.total} topics finished
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Completed Topics Interactive Master List */}
      <div className="completed-topics-list-card">
        <h3>Topic Completion Checklist & Status</h3>
        <div className="topics-checklist-rows">
          {milestones.flatMap(m => m.steps).map((step) => {
            const isDone = !!completedSteps[step.id];

            return (
              <div key={step.id} className={`topic-row-item ${isDone ? 'done' : ''}`}>
                <div className="topic-row-left">
                  <input
                    type="checkbox"
                    className="step-checkbox"
                    checked={isDone}
                    onChange={() => handleToggleStep(step.id)}
                  />
                  <span className="topic-row-name">{step.title}</span>
                </div>
                <span className={`steps-count-badge ${isDone ? 'complete' : ''}`}>
                  {isDone ? 'Mastered ✓' : 'Pending'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProgressTrackerView;
