import React from 'react';
import './Loader.css';

const Loader = ({ size = 'md', fullScreen = false }) => {
  if (fullScreen) {
    return (
      <div className="loader-overlay">
        <div className={`loader loader-${size}`}></div>
      </div>
    );
  }
  return <div className={`loader loader-${size}`}></div>;
};

export default Loader;
