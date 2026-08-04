import React from 'react';
import './Loader.css';

export const Loader = ({ size = 'md', className = '', ...props }) => {
  return (
    <div
      className={`loader-spinner loader-${size} ${className}`}
      role="status"
      aria-label="Loading"
      {...props}
    />
  );
};

export const FullScreenLoader = ({ message = 'Loading PlacementHub Admin...' }) => {
  return (
    <div className="fullscreen-loader-overlay">
      <Loader size="lg" />
      <span className="fullscreen-loader-text">{message}</span>
    </div>
  );
};

export const Skeleton = ({
  variant = 'text', // 'text' | 'circle' | 'rect'
  width,
  height,
  className = '',
  style = {}
}) => {
  const inlineStyle = {
    width: width || (variant === 'circle' ? '40px' : '100%'),
    height: height || (variant === 'circle' ? '40px' : variant === 'text' ? '1rem' : '120px'),
    ...style
  };

  return (
    <div
      className={`skeleton skeleton-${variant} ${className}`}
      style={inlineStyle}
    />
  );
};

export default Loader;
