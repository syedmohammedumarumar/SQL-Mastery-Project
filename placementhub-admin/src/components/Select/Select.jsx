import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, X, Check } from 'lucide-react';
import './Select.css';

export const Select = ({
  label,
  options = [],
  value,
  onChange,
  placeholder = 'Select an option...',
  searchable = false,
  clearable = false,
  error,
  helperText,
  disabled = false,
  required = false,
  fullWidth = true,
  size = 'md',
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    if (option.disabled) return;
    if (typeof onChange === 'function') {
      const syntheticEvent = {
        target: { value: option.value, name: label },
        value: option.value,
        toString: () => option.value
      };
      onChange(syntheticEvent, option.value);
    }
    setIsOpen(false);
    setSearchTerm('');
  };

  const handleClear = (e) => {
    e.stopPropagation();
    onChange(null);
  };

  const filteredOptions = searchable
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

  return (
    <div
      ref={containerRef}
      className={`select-wrapper ${className}`}
      style={{ width: fullWidth ? '100%' : 'auto' }}
    >
      {label && (
        <label className="select-label">
          {label}
          {required && <span className="select-required">*</span>}
        </label>
      )}

      <div
        className={`select-control select-${size} ${isOpen ? 'select-control-open' : ''} ${disabled ? 'select-control-disabled' : ''}`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        tabIndex={disabled ? -1 : 0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!disabled) setIsOpen(!isOpen);
          }
          if (e.key === 'Escape') setIsOpen(false);
        }}
      >
        <div className="select-value-container">
          {selectedOption ? (
            <>
              {selectedOption.icon && <span>{selectedOption.icon}</span>}
              <span>{selectedOption.label}</span>
            </>
          ) : (
            <span className="select-placeholder">{placeholder}</span>
          )}
        </div>

        <div className="select-actions">
          {clearable && selectedOption && !disabled && (
            <button
              type="button"
              className="select-clear-btn"
              onClick={handleClear}
              aria-label="Clear selection"
            >
              <X size={14} />
            </button>
          )}
          <ChevronDown
            size={16}
            className={`select-chevron ${isOpen ? 'select-chevron-open' : ''}`}
          />
        </div>
      </div>

      {isOpen && !disabled && (
        <div className="select-menu">
          {searchable && (
            <div className="select-search-container">
              <input
                type="text"
                className="select-search-input"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                autoFocus
              />
            </div>
          )}

          {filteredOptions.length > 0 ? (
            filteredOptions.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <div
                  key={opt.value}
                  className={`select-option ${isSelected ? 'select-option-selected' : ''} ${opt.disabled ? 'select-option-disabled' : ''}`}
                  onClick={() => handleSelect(opt)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {opt.icon && <span>{opt.icon}</span>}
                    <span>{opt.label}</span>
                  </div>
                  {isSelected && <Check size={14} />}
                </div>
              );
            })
          ) : (
            <div className="select-no-options">No options found</div>
          )}
        </div>
      )}

      {error ? (
        <span className="select-error-text">{error}</span>
      ) : helperText ? (
        <span className="select-helper-text">{helperText}</span>
      ) : null}
    </div>
  );
};

export default Select;
