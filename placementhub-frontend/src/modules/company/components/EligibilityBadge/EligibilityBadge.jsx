import React from 'react';
import { CheckCircle2, GraduationCap, GitBranch, Ban, AlertTriangle, FileText } from 'lucide-react';
import './EligibilityBadge.css';

const EligibilityBadge = ({ eligibility }) => {
  if (!eligibility) return null;

  const rows = [
    {
      icon: <GraduationCap size={16} />,
      label: 'Min. CGPA',
      value: `${eligibility.cgpa} / 10`,
      highlight: true,
    },
    {
      icon: <Ban size={16} />,
      label: 'Active Backlogs',
      value: eligibility.backlogs === 0 ? 'None allowed' : `Up to ${eligibility.backlogs}`,
      danger: eligibility.backlogs === 0,
    },
    {
      icon: <GitBranch size={16} />,
      label: 'Eligible Branches',
      value: eligibility.branches.join(', '),
    },
    {
      icon: <FileText size={16} />,
      label: 'Eligible Year',
      value: eligibility.year,
    },
  ];

  return (
    <div className="eligibility-card">
      <div className="eligibility-card__header">
        <CheckCircle2 size={20} className="eligibility-header-icon" />
        <h3 className="eligibility-card__title">Eligibility Criteria</h3>
      </div>

      <ul className="eligibility-rows">
        {rows.map((row, i) => (
          <li key={i} className={`eligibility-row ${row.highlight ? 'eligibility-row--highlight' : ''}`}>
            <span className={`eligibility-row__icon ${row.danger ? 'icon-danger' : ''}`}>
              {row.icon}
            </span>
            <div className="eligibility-row__content">
              <span className="eligibility-row__label">{row.label}</span>
              <span className={`eligibility-row__value ${row.highlight ? 'value-primary' : ''} ${row.danger ? 'value-danger' : ''}`}>
                {row.value}
              </span>
            </div>
          </li>
        ))}
      </ul>

      {eligibility.notes && (
        <div className="eligibility-notes">
          <AlertTriangle size={14} className="eligibility-notes__icon" />
          <p className="eligibility-notes__text">{eligibility.notes}</p>
        </div>
      )}
    </div>
  );
};

export default EligibilityBadge;
