import React, { useState } from 'react';
import { Edit, Mail, Phone, GraduationCap, Award, BookOpen, Globe, ShieldCheck, User } from 'lucide-react';
import './ProfileCard.css';

const ProfileCard = ({ profile = {}, onEdit }) => {
  const [imgError, setImgError] = useState(false);

  const {
    name = 'Syed Mohammed Umar',
    usn = '1PH22CS045',
    dept = 'Computer Science & Engineering',
    batch = '2026',
    email = 'umar.student@placementhub.edu',
    phone = '+91 98765 43210',
    cgpa = '8.75',
    backlogs = '0',
    tenthPct = '94.5%',
    twelfthPct = '91.2%',
    avatar = '',
    github = '',
    linkedin = '',
    portfolio = '',
    targetRole = 'Software Development Engineer (SDE-1)',
    bio = ''
  } = profile;

  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'U';

  return (
    <div className="profile-card glass fade-in" style={{ padding: '1.75rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative', marginBottom: '2rem' }}>
      {/* Top Banner */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            {!imgError && avatar && avatar.startsWith('http') ? (
              <img
                src={avatar}
                alt={`${name}'s avatar`}
                onError={() => setImgError(true)}
                style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--primary, #6366f1)', boxShadow: '0 8px 20px rgba(99, 102, 241, 0.25)' }}
              />
            ) : (
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  border: '3px solid var(--primary, #6366f1)',
                  boxShadow: '0 8px 20px rgba(99, 102, 241, 0.3)'
                }}
              >
                {initials}
              </div>
            )}
            <span style={{ position: 'absolute', bottom: '2px', right: '2px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#10b981', border: '2px solid #111827' }} title="Verified Active Student"></span>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary, #ffffff)', margin: 0 }}>{name}</h2>
              <span style={{ fontSize: '0.75rem', padding: '0.15rem 0.5rem', borderRadius: '6px', backgroundColor: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', fontWeight: 600 }}>
                {usn}
              </span>
            </div>

            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #cbd5e1)', marginTop: '0.25rem', margin: '0.25rem 0 0 0', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <GraduationCap size={16} color="var(--primary, #6366f1)" />
              {dept} • Class of {batch}
            </p>

            <div style={{ marginTop: '0.4rem', fontSize: '0.8125rem', color: '#10b981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <ShieldCheck size={15} />
              Target Role: <span style={{ color: 'var(--text-primary, #f8fafc)' }}>{targetRole}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onEdit}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.55rem 1rem',
            borderRadius: '8px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            color: 'var(--text-primary, #ffffff)',
            fontWeight: 600,
            fontSize: '0.8125rem',
            cursor: 'pointer'
          }}
        >
          <Edit size={15} /> Edit Placement Profile
        </button>
      </div>

      {bio && (
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #cbd5e1)', lineHeight: 1.6, backgroundColor: 'rgba(0, 0, 0, 0.2)', padding: '0.85rem 1rem', borderRadius: '10px', borderLeft: '3px solid var(--primary, #6366f1)', margin: 0 }}>
          {bio}
        </p>
      )}

      {/* Academic Grid */}
      <div>
        <h4 style={{ fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted, #94a3b8)', marginBottom: '0.75rem' }}>
          Academic Metrics & Eligibility
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.85rem' }}>
          <div style={{ padding: '0.75rem 1rem', borderRadius: '10px', backgroundColor: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #94a3b8)' }}>Current CGPA</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary, #6366f1)', marginTop: '0.15rem' }}>{cgpa} / 10</div>
          </div>

          <div style={{ padding: '0.75rem 1rem', borderRadius: '10px', backgroundColor: parseInt(backlogs) === 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', border: parseInt(backlogs) === 0 ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid rgba(239, 68, 68, 0.2)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #94a3b8)' }}>Active Backlogs</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: parseInt(backlogs) === 0 ? '#10b981' : '#ef4444', marginTop: '0.15rem' }}>{backlogs} Backlogs</div>
          </div>

          <div style={{ padding: '0.75rem 1rem', borderRadius: '10px', backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #94a3b8)' }}>10th Grade Score</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary, #ffffff)', marginTop: '0.15rem' }}>{tenthPct}</div>
          </div>

          <div style={{ padding: '0.75rem 1rem', borderRadius: '10px', backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #94a3b8)' }}>12th / Diploma %</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary, #ffffff)', marginTop: '0.15rem' }}>{twelfthPct}</div>
          </div>
        </div>
      </div>

      {/* Contact & Professional Links Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color, rgba(255, 255, 255, 0.08))' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap', fontSize: '0.8125rem', color: 'var(--text-secondary, #cbd5e1)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Mail size={14} color="var(--primary, #6366f1)" /> {email}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Phone size={14} color="var(--primary, #6366f1)" /> {phone}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary, #cbd5e1)', textDecoration: 'none', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Globe size={14} /> GitHub
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa', textDecoration: 'none', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Globe size={14} /> LinkedIn
            </a>
          )}
          {portfolio && (
            <a href={portfolio} target="_blank" rel="noopener noreferrer" style={{ color: '#10b981', textDecoration: 'none', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Globe size={14} /> Portfolio
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
