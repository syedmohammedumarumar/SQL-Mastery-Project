import React from 'react';
import './Input.css';

const Input = ({
  label,
  id,
  type = 'text',
  error,
  helperText,
  className = '',
  icon,
  rightElement,
  ...props
}) => {
  return (
    <div className={`input-group ${error ? 'input-has-error' : ''} ${className}`}>
      {label && <label htmlFor={id} className="input-label">{label}</label>}
      <div className="input-wrapper">
        {icon && <span className="input-icon">{icon}</span>}
        <input
          id={id}
          type={type}
          className={`input-field ${icon ? 'input-with-icon' : ''} ${rightElement ? 'input-with-right-element' : ''}`}
          {...props}
        />
        {rightElement && <div className="input-right-element">{rightElement}</div>}
      </div>
      {error && <p className="input-error-msg">{error}</p>}
      {helperText && !error && <p className="input-helper-msg">{helperText}</p>}
    </div>
  );
};

export default Input;
