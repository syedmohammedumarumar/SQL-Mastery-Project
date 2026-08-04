import React, { useState } from 'react';
import { ExternalLink, Award, Layers, Target, CheckCircle2 } from 'lucide-react';

const CompanyRoadmap = ({ companies }) => {
  const [selectedCompanyId, setSelectedCompanyId] = useState(companies[0]?.id || 'comp-google');

  const selectedCompany = companies.find((c) => c.id === selectedCompanyId) || companies[0];

  return (
    <div className="company-roadmaps-section fade-in">
      {/* Company Selector Cards Grid */}
      <div className="company-selector-grid">
        {companies.map((comp) => {
          const isActive = comp.id === selectedCompanyId;

          return (
            <div
              key={comp.id}
              className={`company-select-card ${isActive ? 'active' : ''}`}
              onClick={() => setSelectedCompanyId(comp.id)}
            >
              <div className="comp-header-flex">
                <span className="comp-logo">{comp.logo}</span>
                <span className="comp-badge">{comp.badge}</span>
              </div>
              <div className="comp-name">{comp.name}</div>
              <div className="comp-stats">
                <span>{comp.roundsCount} Rounds</span>
                <span>• {comp.avgPackage}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Company Detail View */}
      {selectedCompany && (
        <div className="company-details-card">
          <div className="comp-details-header">
            <div className="comp-title-group">
              <h2>
                <span>{selectedCompany.logo}</span>
                {selectedCompany.name} Preparation Track
              </h2>
              <p className="comp-overview-text">{selectedCompany.overview}</p>
            </div>

            <div className="comp-pills-row">
              <span
                className={`comp-pill ${
                  selectedCompany.difficulty.toLowerCase().includes('hard')
                    ? 'diff-hard'
                    : selectedCompany.difficulty.toLowerCase().includes('medium')
                    ? 'diff-medium'
                    : 'diff-easy'
                }`}
              >
                Difficulty: {selectedCompany.difficulty}
              </span>
              <span className="comp-pill pkg">Avg CTC: {selectedCompany.avgPackage}</span>
            </div>
          </div>

          {/* Interview Rounds Timeline */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers size={18} color="#38bdf8" />
              Interview Rounds Breakdown
            </h3>

            <div className="rounds-timeline">
              {selectedCompany.rounds.map((round, idx) => (
                <div key={idx} className="timeline-step-item">
                  <div className="timeline-marker">{idx + 1}</div>
                  <div className="timeline-content">
                    <div className="timeline-title-row">
                      <span className="timeline-title">{round.name}</span>
                      <span className="timeline-duration">{round.duration}</span>
                    </div>
                    <p className="timeline-desc">{round.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Must Do Topics & Problem Recommendations */}
          <div className="two-col-layout">
            <div className="section-box">
              <h3>
                <Target size={18} color="#c084fc" />
                Must-Master Core Topics
              </h3>
              <div className="topics-tags-cloud">
                {selectedCompany.mustDoTopics.map((topic, i) => (
                  <span key={i} className="topic-tag-chip">
                    #{topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="section-box">
              <h3>
                <Award size={18} color="#f59e0b" />
                Top Tagged Interview Questions
              </h3>
              <div className="problems-list-group">
                {selectedCompany.popularProblems.map((prob, i) => (
                  <a
                    key={i}
                    href={prob.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="problem-item-row"
                  >
                    <span className="prob-title">{prob.title}</span>
                    <span className={`prob-diff ${prob.diff}`}>{prob.diff}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyRoadmap;
