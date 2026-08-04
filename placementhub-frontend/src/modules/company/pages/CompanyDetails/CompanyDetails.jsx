import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Building2, Globe, Calendar, Users, 
  MapPin, Briefcase, IndianRupee, GraduationCap, 
  Clock, CheckCircle2, Award, AlertTriangle
} from 'lucide-react';
import companyService from '../../../../services/companyService';
import Loader from '../../../../components/Loader/Loader';
import ErrorState from '../../../../components/ErrorState/ErrorState';
import './CompanyDetails.css';

const STATUS_CONFIG = {
  Active: { label: 'Active', className: 'status-active' },
  Upcoming: { label: 'Upcoming', className: 'status-upcoming' },
  Closed: { label: 'Closed', className: 'status-closed' },
};

const TYPE_CONFIG = {
  Product: { label: 'Product', className: 'type-product' },
  Service: { label: 'Service', className: 'type-service' },
};

const CompanyDetails = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCompanyDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await companyService.getById(id);
        if (!data) {
          throw new Error(`Company with ID ${id} not found.`);
        }
        setCompany(data);
      } catch (err) {
        console.error('Error fetching company details:', err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanyDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="company-details-loader">
        <Loader size="lg" />
        <p className="loader-text">Loading company insights...</p>
      </div>
    );
  }

  if (error || !company) {
    return (
      <div className="company-details-error">
        <ErrorState 
          title="Company Not Found"
          description={error?.message || "We couldn't find the company you were looking for. It may have been removed or you may have followed an invalid link."}
          onRetry={() => window.location.reload()}
        />
        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <Link to="/companies" className="btn btn-outline btn-md">
            <ArrowLeft size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            Back to Companies
          </Link>
        </div>
      </div>
    );
  }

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

  // Group skills by category
  const skillsByCategory = company.skills?.reduce((acc, skill) => {
    const cat = skill.category || 'other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {}) || {};

  const getCategoryLabel = (cat) => {
    const labels = {
      core: 'Core CS / Fundamentals',
      programming: 'Programming Languages',
      frontend: 'Frontend Technologies',
      backend: 'Backend Technologies',
      database: 'Databases & Storage',
      cloud: 'Cloud & Infrastructure',
      infra: 'Infrastructure & Networking',
      platform: 'Platform Knowledge',
      aptitude: 'Aptitude & Logical Reasoning',
      soft: 'Soft Skills & Behavioral',
      other: 'Other Skills',
    };
    return labels[cat] || cat.toUpperCase();
  };

  return (
    <div className="company-details-page animate-fade-in">
      {/* Breadcrumb & Navigation */}
      <nav className="company-details-nav">
        <Link to="/companies" className="company-details-back-link">
          <ArrowLeft size={16} />
          <span>Back to Companies</span>
        </Link>
      </nav>

      {/* Hero Header Section */}
      <header className="company-details-hero">
        <div className="company-details-hero__stripe" style={{ backgroundColor: company.color }}></div>
        <div className="company-details-hero__body">
          <div className="company-details-hero__branding">
            <div className="company-details-hero__logo" style={{ borderColor: `${company.color}40` }}>
              <span>{company.logo}</span>
            </div>
            <div className="company-details-hero__titles">
              <div className="company-details-hero__badge-row">
                <span className={`company-badge ${typeCfg.className}`}>{typeCfg.label}</span>
                <span className={`company-badge ${statusCfg.className}`}>{statusCfg.label}</span>
              </div>
              <h1 className="company-details-hero__name">{company.name}</h1>
              <p className="company-details-hero__role">
                <Briefcase size={16} />
                <span>{company.role}</span>
              </p>
            </div>
          </div>

          <div className="company-details-hero__meta-grid">
            <div className="company-details-hero__meta-card">
              <span className="meta-card-label">Package Offer</span>
              <span className="meta-card-value text-highlight">
                <IndianRupee size={18} />
                {company.package}
              </span>
            </div>
            <div className="company-details-hero__meta-card">
              <span className="meta-card-label">Location</span>
              <span className="meta-card-value">
                <MapPin size={18} />
                {company.location}
              </span>
            </div>
            <div className="company-details-hero__meta-card">
              <span className="meta-card-label">Application Deadline</span>
              <span className={`meta-card-value ${isUrgent ? 'text-urgent' : ''}`}>
                <Clock size={18} />
                {deadlineText}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Two-Column Details Layout */}
      <div className="company-details-grid">
        {/* Left Side: Main Insights */}
        <main className="company-details-main">
          {/* Section: Overview */}
          <section className="details-section">
            <h2 className="details-section__title">
              <Building2 size={20} />
              About {company.name}
            </h2>
            <div className="details-card overview-card">
              <p className="company-description">{company.description}</p>
              
              <div className="company-meta-highlights">
                {company.website && (
                  <a href={company.website} target="_blank" rel="noopener noreferrer" className="highlight-item-link">
                    <Globe size={16} />
                    <span>Official Careers</span>
                  </a>
                )}
                {company.founded && (
                  <div className="highlight-item">
                    <Calendar size={16} />
                    <span>Founded {company.founded}</span>
                  </div>
                )}
                {company.employees && (
                  <div className="highlight-item">
                    <Users size={16} />
                    <span>{company.employees} Employees</span>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Section: Hiring Process Timeline */}
          {company.hiringProcess && company.hiringProcess.length > 0 && (
            <section className="details-section">
              <h2 className="details-section__title">
                <Award size={20} />
                Hiring Process
              </h2>
              <div className="details-card timeline-card">
                <div className="hiring-timeline">
                  {company.hiringProcess.map((round, idx) => (
                    <div key={idx} className="timeline-step">
                      <div className="timeline-step__left">
                        <div className="timeline-step__badge" style={{ backgroundColor: `${company.color}15`, color: company.color }}>
                          {round.step || idx + 1}
                        </div>
                        {idx < company.hiringProcess.length - 1 && <div className="timeline-step__line"></div>}
                      </div>
                      <div className="timeline-step__right">
                        <div className="timeline-step__header">
                          <h3 className="timeline-step__name">{round.title}</h3>
                          {round.duration && (
                            <span className="timeline-step__duration">
                              <Clock size={12} />
                              {round.duration}
                            </span>
                          )}
                        </div>
                        <p className="timeline-step__desc">{round.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Section: Required Skills */}
          {company.skills && company.skills.length > 0 && (
            <section className="details-section">
              <h2 className="details-section__title">
                <CheckCircle2 size={20} />
                Required Skills
              </h2>
              <div className="details-card skills-card">
                <div className="skills-categories-grid">
                  {Object.entries(skillsByCategory).map(([category, skills]) => (
                    <div key={category} className="skills-category-group">
                      <h4 className="skills-category-group__name">{getCategoryLabel(category)}</h4>
                      <div className="skills-badges-list">
                        {skills.map((skill, sIdx) => (
                          <div key={sIdx} className="skill-item-badge">
                            <span className="skill-item-name">{skill.name}</span>
                            {skill.level && (
                              <span className={`skill-level-indicator level-${skill.level.toLowerCase()}`}>
                                {skill.level}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Section: Preparation Tips */}
          {company.tips && company.tips.length > 0 && (
            <section className="details-section">
              <h2 className="details-section__title">
                <Users size={20} />
                Preparation Tips
              </h2>
              <div className="details-card tips-card">
                <ul className="tips-list">
                  {company.tips.map((tip, idx) => (
                    <li key={idx} className="tip-item">
                      <span className="tip-icon" style={{ color: company.color }}>✓</span>
                      <p className="tip-text">{tip}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </main>

        {/* Right Side: Eligibility Sidebar */}
        <aside className="company-details-sidebar">
          <div className="sticky-sidebar">
            <div className="details-card eligibility-card">
              <header className="eligibility-card__header">
                <GraduationCap size={22} className="eligibility-card__icon" />
                <h3 className="eligibility-card__title">Eligibility Criteria</h3>
              </header>

              <div className="eligibility-card__body">
                {company.eligibility?.cgpa !== undefined && (
                  <div className="eligibility-field">
                    <span className="eligibility-label">Minimum CGPA Cutoff</span>
                    <span className="eligibility-value highlight-value">
                      🎓 {company.eligibility.cgpa.toFixed(1)} and above
                    </span>
                  </div>
                )}

                {company.eligibility?.backlogs !== undefined && (
                  <div className="eligibility-field">
                    <span className="eligibility-label">Active Backlogs Allowed</span>
                    <span className={`eligibility-value ${company.eligibility.backlogs === 0 ? 'value-strict' : 'value-allow'}`}>
                      {company.eligibility.backlogs === 0 ? 'No Backlogs Allowed' : `${company.eligibility.backlogs} Allowed`}
                    </span>
                  </div>
                )}

                {company.eligibility?.year && (
                  <div className="eligibility-field">
                    <span className="eligibility-label">Eligible Batch / Year</span>
                    <span className="eligibility-value">{company.eligibility.year}</span>
                  </div>
                )}

                {company.eligibility?.branches && company.eligibility.branches.length > 0 && (
                  <div className="eligibility-field">
                    <span className="eligibility-label">Eligible Branches</span>
                    <div className="branches-chips-container">
                      {company.eligibility.branches.map((branch) => (
                        <span key={branch} className="branch-pill">{branch}</span>
                      ))}
                    </div>
                  </div>
                )}

                {company.eligibility?.notes && (
                  <div className="eligibility-notes-box">
                    <div className="eligibility-notes-title">
                      <AlertTriangle size={14} />
                      <span>Important Academic Notes</span>
                    </div>
                    <p className="eligibility-notes-text">{company.eligibility.notes}</p>
                  </div>
                )}
              </div>

              <footer className="eligibility-card__footer">
                {company.status === 'Active' ? (
                  <button 
                    className="btn btn-primary btn-md w-full"
                    onClick={() => alert(`Starting application process for ${company.name} - SDE...`)}
                  >
                    Apply Now
                  </button>
                ) : company.status === 'Upcoming' ? (
                  <button className="btn btn-secondary btn-md w-full" disabled>
                    Registrations Opening Soon
                  </button>
                ) : (
                  <button className="btn btn-danger btn-md w-full" disabled style={{ background: '#cbd5e1', color: '#64748b', cursor: 'not-allowed' }}>
                    Drive Closed
                  </button>
                )}
              </footer>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CompanyDetails;
