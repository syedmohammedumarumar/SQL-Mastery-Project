// src/components/ui/Button.jsx
import React from 'react';
import './Button.css';

/**
 * Reusable button component.
 * Props:
 * - variant: 'primary' | 'secondary' | 'icon' (default: 'primary')
 * - onClick: function
 * - children: node
 * - className: additional classes
 * - ariaLabel: accessible label for icon‑only buttons
 */
const Button = ({ variant = 'primary', onClick, children, className = '', ariaLabel }) => {
  const variantClass = `btn-${variant}`;
  return (
    <button
      type="button"
      className={`btn ${variantClass} ${className}`.trim()}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
};

export default Button;
