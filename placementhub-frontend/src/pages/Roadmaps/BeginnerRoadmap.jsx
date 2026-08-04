import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Clock, BookOpen, ExternalLink, CheckCircle2 } from 'lucide-react';

const BeginnerRoadmap = ({ milestones, completedSteps, onToggleStep }) => {
  const [expandedMilestones, setExpandedMilestones] = useState({ 'b-m1': true, 'b-m2': true });

  const toggleMilestone = (id) => {
    setExpandedMilestones(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="milestones-list fade-in">
      {milestones.map((m) => {
        const isExpanded = expandedMilestones[m.id];
        const completedCount = m.steps.filter(s => completedSteps[s.id]).length;
        const totalCount = m.steps.length;
        const isAllComplete = completedCount === totalCount && totalCount > 0;

        return (
          <div key={m.id} className="milestone-card">
            <div className="milestone-header" onClick={() => toggleMilestone(m.id)}>
              <div className="milestone-header-left">
                <div className="milestone-icon-badge">
                  <BookOpen size={20} />
                </div>
                <div className="milestone-title-area">
                  <h3>{m.milestone}</h3>
                  <div className="milestone-meta">
                    <span className="weeks-tag">
                      <Clock size={14} />
                      {m.estimatedWeeks}
                    </span>
                    <span>• {m.category}</span>
                  </div>
                </div>
              </div>

              <div className="milestone-header-right">
                <span className={`steps-count-badge ${isAllComplete ? 'complete' : ''}`}>
                  {isAllComplete ? <><CheckCircle2 size={14} style={{ display: 'inline', marginRight: 4 }} /> Completed</> : `${completedCount}/${totalCount} Done`}
                </span>
                {isExpanded ? <ChevronUp size={20} color="#94a3b8" /> : <ChevronDown size={20} color="#94a3b8" />}
              </div>
            </div>

            {isExpanded && (
              <div className="milestone-body">
                <p className="milestone-desc">{m.description}</p>
                <div className="steps-grid">
                  {m.steps.map((step) => {
                    const isDone = !!completedSteps[step.id];

                    return (
                      <div key={step.id} className={`step-card ${isDone ? 'completed' : ''}`}>
                        <div>
                          <div className="step-header">
                            <input
                              type="checkbox"
                              className="step-checkbox"
                              checked={isDone}
                              onChange={() => onToggleStep(step.id)}
                            />
                            <div className="step-title">{step.title}</div>
                          </div>
                          <p className="step-desc">{step.description}</p>
                        </div>

                        {step.resources && step.resources.length > 0 && (
                          <div className="step-resources">
                            <div className="resources-label">Curated Resources</div>
                            <div className="resource-links">
                              {step.resources.map((res, idx) => (
                                <a
                                  key={idx}
                                  href={res.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="resource-link-chip"
                                >
                                  {res.name}
                                  <ExternalLink size={12} />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default BeginnerRoadmap;
