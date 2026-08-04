import React from 'react';
import {
  User, Building2, Briefcase, Award, CheckCircle2, AlertTriangle,
  HelpCircle, Code, MessageSquare, Lightbulb, ShieldCheck, Hash
} from 'lucide-react';
import { Modal, Button } from '../../../components';
import './ExperienceDetailsModal.css';

export const ExperienceDetailsModal = ({ isOpen, onClose, experience, onModerationChange }) => {
  if (!experience) return null;

  const statusCls =
    experience.status === 'Approved' ? 'badge-active' :
    experience.status === 'Pending Review' ? 'badge-upcoming' : 'badge-closing';

  const isSelected = experience.verdict?.toLowerCase().includes('selected');

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Student Interview Experience Log"
      size="lg"
      footer={
        <>
          <div style={{ display: 'flex', gap: '0.5rem', marginRight: 'auto' }}>
            <Button
              variant={experience.status === 'Approved' ? 'success' : 'secondary'}
              size="sm"
              leftIcon={<CheckCircle2 size={14} />}
              onClick={() => onModerationChange(experience.id, 'Approved')}
            >
              Approve Post
            </Button>
            <Button
              variant={experience.status === 'Flagged' ? 'danger' : 'secondary'}
              size="sm"
              leftIcon={<AlertTriangle size={14} />}
              onClick={() => onModerationChange(experience.id, 'Flagged')}
            >
              Flag Post
            </Button>
          </div>

          <Button variant="secondary" onClick={onClose}>
            Close Window
          </Button>
        </>
      }
    >
      <div className="exp-details-wrapper">
        {/* Hero Banner */}
        <div className="exp-details-hero">
          <div className="exp-details-avatar">
            {experience.studentName ? experience.studentName.charAt(0).toUpperCase() : 'S'}
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {experience.studentName}
              </h3>
              <span className={`drive-badge ${statusCls}`}>{experience.status}</span>
            </div>

            <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.2rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span><Hash size={13} inline /> {experience.usn}</span>
              <span>•</span>
              <span><Building2 size={13} inline /> <strong>{experience.company}</strong> ({experience.role})</span>
              <span>•</span>
              <span>Difficulty: <strong style={{ color: 'var(--primary)' }}>{experience.difficulty}</strong></span>
            </div>

            <div style={{ marginTop: '0.5rem', fontSize: '0.8125rem', fontWeight: 700, color: isSelected ? 'var(--success)' : 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Award size={15} /> Verdict: {experience.verdict}
            </div>
          </div>
        </div>

        {/* Technical Questions */}
        {experience.technicalQuestions && experience.technicalQuestions.length > 0 && (
          <div className="exp-section-card">
            <div className="exp-section-title">
              <HelpCircle size={16} style={{ color: 'var(--primary)' }} />
              Technical Conceptual Questions ({experience.technicalQuestions.length})
            </div>

            <div className="exp-question-list">
              {experience.technicalQuestions.map((q, idx) => (
                <div key={idx} className="exp-question-item">
                  <strong>Q{idx + 1}:</strong> {q}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Coding Questions */}
        {experience.codingQuestions && experience.codingQuestions.length > 0 && (
          <div className="exp-section-card">
            <div className="exp-section-title">
              <Code size={16} style={{ color: '#6366f1' }} />
              Coding & Algorithm Problems ({experience.codingQuestions.length})
            </div>

            <div className="exp-question-list">
              {experience.codingQuestions.map((q, idx) => (
                <div key={idx} className="exp-question-item">
                  <strong>Problem {idx + 1}:</strong> {q}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HR Questions */}
        {experience.hrQuestions && experience.hrQuestions.length > 0 && (
          <div className="exp-section-card">
            <div className="exp-section-title">
              <MessageSquare size={16} style={{ color: '#f59e0b' }} />
              HR & Behavioral Questions ({experience.hrQuestions.length})
            </div>

            <div className="exp-question-list">
              {experience.hrQuestions.map((q, idx) => (
                <div key={idx} className="exp-question-item">
                  <strong>HR Q{idx + 1}:</strong> {q}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Advice / Tips Box */}
        {experience.tips && (
          <div className="exp-tips-box">
            <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.35rem' }}>
              <Lightbulb size={16} /> Preparation Advice for Junior Students:
            </div>
            {experience.tips}
          </div>
        )}
      </div>
    </Modal>
  );
};

export default ExperienceDetailsModal;
