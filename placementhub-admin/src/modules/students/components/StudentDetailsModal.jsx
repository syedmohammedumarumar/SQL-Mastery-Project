import React, { useState } from 'react';
import {
  User, Mail, Phone, Hash, Award, FileText, Globe, Code,
  Briefcase, CheckCircle2, ExternalLink, ShieldCheck, Eye
} from 'lucide-react';
import { Modal, Button } from '../../../components';
import './StudentDetailsModal.css';

export const StudentDetailsModal = ({ isOpen, onClose, student }) => {
  const [showResumePreview, setShowResumePreview] = useState(false);

  if (!student) return null;

  const statusCls =
    student.status === 'Placed' ? 'badge-active' :
    student.status === 'In Process' ? 'badge-upcoming' : 'badge-closing';

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="Student Profile Overview"
        size="lg"
        footer={
          <Button variant="secondary" onClick={onClose}>
            Close Window
          </Button>
        }
      >
        <div className="student-details-wrapper">
          {/* Hero Header */}
          <div className="student-details-hero">
            <div className="student-details-avatar">
              {student.name ? student.name.charAt(0).toUpperCase() : 'S'}
            </div>

            <div style={{ flex: 1 }}>
              <div className="student-details-name">{student.name}</div>
              <div className="student-details-sub">
                <span><Hash size={13} inline /> {student.usn}</span>
                <span>•</span>
                <span>Dept: <strong>{student.department}</strong></span>
                <span>•</span>
                <span>Batch of {student.batch}</span>
                <span className={`student-details-status-badge ${statusCls}`}>
                  {student.status}
                </span>
              </div>

              {student.status === 'Placed' && student.companyPlaced && (
                <div style={{ marginTop: '0.5rem', fontSize: '0.8125rem', color: 'var(--success)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Award size={14} /> Placed at: {student.companyPlaced}
                </div>
              )}
            </div>
          </div>

          {/* Details Grid */}
          <div className="student-details-grid">
            {/* Contact & Academic */}
            <div className="student-info-box">
              <div className="student-info-title">
                <User size={16} style={{ color: 'var(--primary)' }} /> Academic Details
              </div>

              <div className="student-info-row">
                <span style={{ color: 'var(--text-muted)' }}>Email Address</span>
                <strong>{student.email}</strong>
              </div>

              <div className="student-info-row">
                <span style={{ color: 'var(--text-muted)' }}>Phone Number</span>
                <span>{student.phone || 'N/A'}</span>
              </div>

              <div className="student-info-row">
                <span style={{ color: 'var(--text-muted)' }}>Current CGPA</span>
                <strong style={{ color: 'var(--primary)' }}>{student.cgpa} / 10.0</strong>
              </div>

              <div className="student-info-row">
                <span style={{ color: 'var(--text-muted)' }}>Active Backlogs</span>
                <span style={{ color: student.backlogs > 0 ? 'var(--danger)' : 'var(--success)', fontWeight: 600 }}>
                  {student.backlogs} {student.backlogs === 0 ? '(Clear)' : ''}
                </span>
              </div>

              <div className="student-info-row">
                <span style={{ color: 'var(--text-muted)' }}>Placement Readiness</span>
                <span style={{ color: 'var(--success)', fontWeight: 700 }}>
                  {student.readinessScore || 85}% Score
                </span>
              </div>
            </div>

            {/* Links & Resume */}
            <div className="student-info-box">
              <div className="student-info-title">
                <FileText size={16} style={{ color: 'var(--primary)' }} /> Profile Documents & Socials
              </div>

              <div className="student-links-group">
                {student.resumeUrl ? (
                  <button
                    type="button"
                    className="student-external-link"
                    onClick={() => setShowResumePreview(true)}
                  >
                    <Eye size={15} /> Preview Resume PDF
                  </button>
                ) : (
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>No Resume Uploaded</span>
                )}

                {student.githubUrl && (
                  <a href={student.githubUrl} target="_blank" rel="noreferrer" className="student-external-link">
                    <Code size={15} /> GitHub <ExternalLink size={12} />
                  </a>
                )}

                {student.linkedinUrl && (
                  <a href={student.linkedinUrl} target="_blank" rel="noreferrer" className="student-external-link">
                    <Globe size={15} /> LinkedIn <ExternalLink size={12} />
                  </a>
                )}
              </div>

              {/* Skills */}
              <div style={{ marginTop: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.375rem' }}>
                  Technical Skills & Competencies
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                  {student.skills && student.skills.length > 0 ? (
                    student.skills.map((skill, idx) => (
                      <span key={idx} className="skill-chip">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>No skills listed</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Applied Placement Drives */}
          <div className="student-info-box">
            <div className="student-info-title">
              <Briefcase size={16} style={{ color: 'var(--primary)' }} /> Applied Campus Placement Drives
            </div>

            {student.appliedDrives && student.appliedDrives.length > 0 ? (
              <div className="applied-drive-list">
                {student.appliedDrives.map((drive, idx) => (
                  <div key={idx} className="applied-drive-item">
                    <div>
                      <strong>{drive.company}</strong> — <span style={{ color: 'var(--text-secondary)' }}>{drive.role}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{drive.date}</span>
                      <span className={`drive-badge ${drive.status === 'Placed' ? 'badge-active' : 'badge-upcoming'}`}>
                        {drive.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', textAlign: 'center', padding: '0.75rem 0' }}>
                No active placement drive applications found for this student.
              </div>
            )}
          </div>
        </div>
      </Modal>

      {/* Resume PDF Modal Preview */}
      {showResumePreview && (
        <Modal
          isOpen={showResumePreview}
          onClose={() => setShowResumePreview(false)}
          title={`Resume Preview — ${student.name}`}
          size="lg"
          footer={
            <>
              <a
                href={student.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="student-external-link"
                style={{ textDecoration: 'none' }}
              >
                Open Original File <ExternalLink size={14} />
              </a>
              <Button variant="secondary" onClick={() => setShowResumePreview(false)}>
                Close
              </Button>
            </>
          }
        >
          <div style={{ height: '500px', width: '100%', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            <iframe
              src={student.resumeUrl}
              title={`Resume of ${student.name}`}
              width="100%"
              height="100%"
              style={{ border: 'none' }}
            />
          </div>
        </Modal>
      )}
    </>
  );
};

export default StudentDetailsModal;
