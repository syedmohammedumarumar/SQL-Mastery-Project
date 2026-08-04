import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import './SearchBar.css';

const SearchBar = ({
  value = '',
  placeholder = 'Search...',
  onSearch,
  debounceTime = 300,
  className = '',
}) => {
  const [query, setQuery] = useState(value);

  // Sync internal state with value prop (e.g. when filters are cleared)
  useEffect(() => {
    setQuery(value);
  }, [value]);

  // Keep latest onSearch callback ref to prevent unnecessary useEffect trigger cycles
  const onSearchRef = useRef(onSearch);
  useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (onSearchRef.current) {
        onSearchRef.current(query);
      }
    }, debounceTime);

    return () => {
      clearTimeout(handler);
    };
  }, [query, debounceTime]);

  const handleClear = () => {
    setQuery('');
  };

  return (
    <div className={`search-bar-group ${className}`}>
      <span className="search-bar-icon">
        <Search size={18} />
      </span>
      <input
        type="text"
        className="search-bar-input"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {query && (
        <button className="search-bar-clear" onClick={handleClear} aria-label="Clear search">
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
