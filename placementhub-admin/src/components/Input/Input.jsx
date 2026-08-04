import React from 'react';
import { X } from 'lucide-react';
import './Input.css';

export const Input = React.forwardRef(({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  size = 'md',
  fullWidth = true,
  required = false,
  disabled = false,
  clearable = false,
  onClear,
  value,
  onChange,
  className = '',
  id,
  type = 'text',
  placeholder,
  ...props
}, ref) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  const containerClasses = [
    'input-wrapper',
    error ? 'input-error' : '',
    disabled ? 'input-disabled' : '',
    leftIcon ? 'input-has-left-icon' : '',
    (rightIcon || (clearable && value)) ? 'input-has-right-icon' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses} style={{ width: fullWidth ? '100%' : 'auto' }}>
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
          {required && <span className="input-required">*</span>}
        </label>
      )}

      <div className="input-field-container">
        {leftIcon && <span className="input-icon-left">{leftIcon}</span>}

        <input
          ref={ref}
          id={inputId}
          type={type}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          className={`input-field input-${size}`}
          {...props}
        />

        {clearable && value && !disabled ? (
          <span className="input-icon-right">
            <button
              type="button"
              className="input-clear-btn"
              onClick={onClear || (() => onChange && onChange({ target: { value: '' } }))}
              aria-label="Clear input"
            >
              <X size={14} />
            </button>
          </span>
        ) : rightIcon ? (
          <span className="input-icon-right">{rightIcon}</span>
        ) : null}
      </div>

      {error ? (
        <span className="input-error-text">{error}</span>
      ) : helperText ? (
        <span className="input-helper-text">{helperText}</span>
      ) : null}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
