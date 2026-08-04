import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import './Breadcrumb.css';

export const Breadcrumb = ({
  items = [],
  separator,
  showHome = true,
  className = ''
}) => {
  return (
    <nav aria-label="Breadcrumb" className={`breadcrumb-wrapper ${className}`}>
      {showHome && (
        <div className="breadcrumb-item">
          <Link to="/dashboard" className="breadcrumb-link">
            <Home size={16} />
            <span>Dashboard</span>
          </Link>
          <span className="breadcrumb-separator">
            {separator || <ChevronRight size={14} />}
          </span>
        </div>
      )}

      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <div key={item.label || index} className="breadcrumb-item">
            {isLast || !item.path ? (
              <span className="breadcrumb-active">
                {item.icon && <span style={{ marginRight: '0.25rem' }}>{item.icon}</span>}
                {item.label}
              </span>
            ) : (
              <Link to={item.path} className="breadcrumb-link">
                {item.icon && <span>{item.icon}</span>}
                <span>{item.label}</span>
              </Link>
            )}

            {!isLast && (
              <span className="breadcrumb-separator">
                {separator || <ChevronRight size={14} />}
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
