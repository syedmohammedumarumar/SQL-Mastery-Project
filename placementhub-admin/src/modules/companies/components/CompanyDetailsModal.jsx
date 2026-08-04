import React from 'react';
import {
  Building2, Briefcase, MapPin, Calendar, Award, DollarSign,
  Globe, User, Mail, CheckCircle2, ListOrdered, ExternalLink
} from 'lucide-react';
import { Modal, Button } from '../../../components';
import './CompanyDetailsModal.css';

export const CompanyDetailsModal = ({ isOpen, onClose, company, onToggleStatus }) => {
  if (!company) return null;

  const statusCls =
    company.status === 'Active Drive' ? 'badge-active' :
    company.status === 'Upcoming' ? 'badge-upcoming' : 'badge-closing';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Company Recruitment Drive Overview"
      size="lg"
      footer={
        <>
          <Button
            variant="secondary"
            onClick={() => {
              const nextStatus =
                company.status === 'Active Drive' ? 'Closed' :
                company.status === 'Upcoming' ? 'Active Drive' : 'Upcoming';
              onToggleStatus(company.id, nextStatus);
            }}
          >
            Mark as {company.status === 'Active Drive' ? 'Closed' : company.status === 'Upcoming' ? 'Active Drive' : 'Upcoming'}
          </Button>
          <Button variant="primary" onClick={onClose}>
            Close Window
          </Button>
        </>
      }
    >
      <div className="company-details-wrapper">
        {/* Hero Header */}
        <div className="company-details-hero">
          <div className="company-details-logo">
            {company.code || company.name.slice(0, 4).toUpperCase()}
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
              <h2 className="company-details-name">{company.name}</h2>
              <span className={`drive-badge ${statusCls}`}>{company.status}</span>
            </div>
            <div className="company-details-role">{company.role}</div>

            <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '0.35rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <span><MapPin size={13} inline /> {company.location}</span>
              <span>•</span>
              <span><Building2 size={13} inline /> {company.industry}</span>
              {company.website && (
                <>
                  <span>•</span>
                  <a href={company.website} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                    Website <ExternalLink size={11} />
                  </a>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="company-details-grid">
          {/* Compensation & Dates */}
          <div className="company-info-box">
            <div className="company-info-title">
              <DollarSign size={16} style={{ color: 'var(--success)' }} /> Package & Schedule
            </div>

            <div className="student-info-row">
              <span style={{ color: 'var(--text-muted)' }}>Annual CTC Offered</span>
              <strong style={{ fontSize: '1rem', color: 'var(--success)' }}>{company.ctcDisplay || `₹${company.ctc} LPA`}</strong>
            </div>

            {company.baseSalary && (
              <div className="student-info-row">
                <span style={{ color: 'var(--text-muted)' }}>Base Salary Component</span>
                <strong>{company.baseSalary}</strong>
              </div>
            )}

            <div className="student-info-row">
              <span style={{ color: 'var(--text-muted)' }}>Campus Drive Date</span>
              <span>{company.driveDate || 'To Be Announced'}</span>
            </div>

            <div className="student-info-row">
              <span style={{ color: 'var(--text-muted)' }}>Registration Deadline</span>
              <span style={{ color: 'var(--danger)', fontWeight: 600 }}>{company.deadline || 'N/A'}</span>
            </div>

            <div className="student-info-row">
              <span style={{ color: 'var(--text-muted)' }}>Registered Applicants</span>
              <strong style={{ color: 'var(--primary)' }}>{company.appliedCount || 0} Students</strong>
            </div>
          </div>

          {/* Eligibility Criteria */}
          <div className="company-info-box">
            <div className="company-info-title">
              <Award size={16} style={{ color: 'var(--primary)' }} /> Eligibility Criteria
            </div>

            <div className="student-info-row">
              <span style={{ color: 'var(--text-muted)' }}>Minimum Cutoff CGPA</span>
              <strong style={{ color: 'var(--primary)' }}>{company.eligibilityCgpa || 7.0}+ CGPA</strong>
            </div>

            <div className="student-info-row">
              <span style={{ color: 'var(--text-muted)' }}>Active Backlogs Allowed</span>
              <span>{company.maxBacklogs || 0} Backlogs max</span>
            </div>

            <div style={{ marginTop: '0.35rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                Eligible Branches / Departments
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {company.eligibleDepts && company.eligibleDepts.map((d, i) => (
                  <span key={i} className="skill-chip">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recruitment Process & Skill Requirements */}
        <div className="company-details-grid">
          {/* Hiring Process Rounds */}
          <div className="company-info-box">
            <div className="company-info-title">
              <ListOrdered size={16} style={{ color: 'var(--primary)' }} /> Recruitment Rounds Sequence
            </div>

            {company.hiringRounds && company.hiringRounds.length > 0 ? (
              <div className="timeline-rounds-list">
                {company.hiringRounds.map((round, idx) => (
                  <div key={idx} className="timeline-round-item">
                    <div className="timeline-round-dot" />
                    <strong>Round {idx + 1}:</strong> {round}
                  </div>
                ))}
              </div>
            ) : (
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>No rounds configured yet.</span>
            )}
          </div>

          {/* Required Skills & Tech Stack */}
          <div className="company-info-box">
            <div className="company-info-title">
              <CheckCircle2 size={16} style={{ color: 'var(--primary)' }} /> Required Tech Skills & HR Info
            </div>

            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.375rem' }}>
                Skill Expectations
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {company.requiredSkills && company.requiredSkills.map((sk, idx) => (
                  <span key={idx} className="skill-chip">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ borderTop: '1px dashed var(--border-subtle)', paddingTop: '0.5rem', marginTop: '0.5rem' }}>
              <div className="student-info-row">
                <span style={{ color: 'var(--text-muted)' }}>HR Recruiter</span>
                <strong>{company.contactPerson || 'HR Team'}</strong>
              </div>
              <div className="student-info-row">
                <span style={{ color: 'var(--text-muted)' }}>Recruiter Email</span>
                <span>{company.contactEmail || 'campus@company.com'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Job Description Text */}
        {company.jobDescription && (
          <div className="company-info-box">
            <div className="company-info-title">
              <Briefcase size={16} style={{ color: 'var(--primary)' }} /> Job Description & Overview
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {company.jobDescription}
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default CompanyDetailsModal;
