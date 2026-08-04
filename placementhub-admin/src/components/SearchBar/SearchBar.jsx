import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import './SearchBar.css';

export const SearchBar = ({
  value: externalValue,
  onChange,
  onSearch,
  placeholder = 'Search records...',
  debounceTime = 300,
  clearable = true,
  size = 'md',
  filterComponent,
  className = ''
}) => {
  const [internalValue, setInternalValue] = useState(externalValue || '');

  useEffect(() => {
    if (externalValue !== undefined) {
      setInternalValue(externalValue);
    }
  }, [externalValue]);

  useEffect(() => {
    if (debounceTime > 0) {
      const handler = setTimeout(() => {
        if (onSearch) onSearch(internalValue);
      }, debounceTime);
      return () => clearTimeout(handler);
    } else {
      if (onSearch) onSearch(internalValue);
    }
  }, [internalValue, debounceTime, onSearch]);

  const handleChange = (e) => {
    const val = e.target.value;
    setInternalValue(val);
    if (onChange) onChange(val);
  };

  const handleClear = () => {
    setInternalValue('');
    if (onChange) onChange('');
    if (onSearch) onSearch('');
  };

  return (
    <div className={`searchbar-wrapper ${className}`}>
      <div className={`searchbar-container searchbar-${size}`}>
        <span className="searchbar-icon-left">
          <Search size={size === 'sm' ? 14 : size === 'lg' ? 18 : 16} />
        </span>

        <input
          type="text"
          className="searchbar-input"
          value={internalValue}
          onChange={handleChange}
          placeholder={placeholder}
        />

        {clearable && internalValue && (
          <button
            type="button"
            className="searchbar-clear-btn"
            onClick={handleClear}
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {filterComponent && <div className="searchbar-filter">{filterComponent}</div>}
    </div>
  );
};

export default SearchBar;
