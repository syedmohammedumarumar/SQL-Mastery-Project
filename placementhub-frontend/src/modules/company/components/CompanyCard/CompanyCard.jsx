import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, IndianRupee, Clock, GraduationCap, ChevronRight, Briefcase } from 'lucide-react';
import './CompanyCard.css';

const STATUS_CONFIG = {
  Active: { label: 'Active', className: 'status-active' },
  Upcoming: { label: 'Upcoming', className: 'status-upcoming' },
  Closed: { label: 'Closed', className: 'status-closed' },
};

const TYPE_CONFIG = {
  Product: { label: 'Product', className: 'type-product' },
  Service: { label: 'Service', className: 'type-service' },
};

const CompanyCard = ({ company }) => {
  const navigate = useNavigate();
  const statusCfg = STATUS_CONFIG[company.status] || STATUS_CONFIG.Active;
  const typeCfg = TYPE_CONFIG[company.type] || TYPE_CONFIG.Product;

  const formatDeadline = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = Math.ceil((date - now) / (1000 * 60 * 60 * 24));
    if (diff < 0) return 'Closed';
    if (diff === 0) return 'Closes Today!';
    if (diff === 1) return 'Closes Tomorrow';
    return `${diff} days left`;
  };

  const deadlineText = formatDeadline(company.deadline);
  const isUrgent =
    company.status === 'Active' &&
    Math.ceil((new Date(company.deadline) - new Date()) / (1000 * 60 * 60 * 24)) <= 3;

  return (
    <article
      className={`company-card ${company.status === 'Closed' ? 'company-card--closed' : ''}`}
      onClick={() => navigate(`/companies/${company.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/companies/${company.id}`)}
      aria-label={`View details for ${company.name}`}
    >
      {/* Card Top accent */}
      <div className="company-card__accent" style={{ background: company.color }}></div>

      <div className="company-card__body">
        {/* Header row */}
        <div className="company-card__header">
          <div className="company-logo" style={{ borderColor: `${company.color}30` }}>
            <span>{company.logo}</span>
          </div>
          <div className="company-card__badges">
            <span className={`company-badge ${typeCfg.className}`}>{typeCfg.label}</span>
            <span className={`company-badge ${statusCfg.className}`}>{statusCfg.label}</span>
          </div>
        </div>

        {/* Name & Role */}
        <div className="company-card__title-block">
          <h3 className="company-card__name">{company.name}</h3>
          <p className="company-card__role">
            <Briefcase size={13} />
            {company.role}
          </p>
        </div>

        {/* Meta info */}
        <ul className="company-card__meta">
          <li className="company-meta-item">
            <IndianRupee size={14} />
            <span>{company.package}</span>
          </li>
          <li className="company-meta-item">
            <MapPin size={14} />
            <span>{company.location}</span>
          </li>
          <li className="company-meta-item">
            <GraduationCap size={14} />
            <span>CGPA ≥ {company.cgpa}</span>
          </li>
        </ul>

        {/* Branches */}
        <div className="company-card__branches">
          {company.branches.slice(0, 4).map((b) => (
            <span key={b} className="branch-chip">{b}</span>
          ))}
          {company.branches.length > 4 && (
            <span className="branch-chip branch-chip--more">+{company.branches.length - 4}</span>
          )}
        </div>

        {/* Footer row */}
        <div className="company-card__footer">
          <span className={`deadline-text ${isUrgent ? 'deadline-urgent' : ''}`}>
            <Clock size={13} />
            {deadlineText}
          </span>
          <button className="company-card__cta">
            View Details <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default CompanyCard;
