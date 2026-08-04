// src/components/ui/Card.jsx
import React from 'react';
import './Card.css';

/**
 * Reusable Card component.
 * Props:
 * - children: content inside the card
 * - className: additional classes
 * - shadow: boolean to apply box-shadow (default true)
 * - radius: 'sm' | 'md' | 'lg' (default 'md')
 */
const Card = ({ children, className = '', shadow = true, radius = 'md' }) => {
  const shadowClass = shadow ? 'card-shadow' : '';
  const radiusClass = `card-radius-${radius}`;
  return (
    <div className={`card ${shadowClass} ${radiusClass} ${className}`.trim()}>
      {children}
    </div>
  );
};

export default Card;
