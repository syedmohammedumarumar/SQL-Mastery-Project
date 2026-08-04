import React, { useState } from 'react';
import SearchBar from '../../../../components/SearchBar/SearchBar';
import { SlidersHorizontal, X, ChevronDown, ChevronUp, Layers, BadgeDollarSign, GitBranch, Activity } from 'lucide-react';
import './CompanySearch.css';

const TYPES   = ['All', 'Product', 'Service'];
const STATUSES = ['All', 'Active', 'Upcoming', 'Closed'];
const BRANCHES = ['All', 'CSE', 'ISE', 'ECE', 'EEE', 'MECH', 'CIVIL'];
const PACKAGES = [
  { label: 'All',      value: 'All',   min: 0,   max: Infinity },
  { label: '< 10 LPA', value: '<10',   min: 0,   max: 10 },
  { label: '10–30 LPA',value: '10-30', min: 10,  max: 30 },
  { label: '30–50 LPA',value: '30-50', min: 30,  max: 50 },
  { label: '> 50 LPA', value: '>50',   min: 50,  max: Infinity },
];

const DEFAULT_FILTERS = { search: '', type: 'All', status: 'All', branch: 'All', package: 'All' };

const CompanySearch = ({ filters, onFilterChange, resultCount, totalCount }) => {
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const activeFilterCount = [
    filters.type    !== 'All' && 'type',
    filters.status  !== 'All' && 'status',
    filters.branch  !== 'All' && 'branch',
    filters.package !== 'All' && 'package',
  ].filter(Boolean).length;

  const hasAnyFilter = filters.search !== '' || activeFilterCount > 0;

  const handleClearAll = () => onFilterChange(DEFAULT_FILTERS);

  return (
    <div className="company-search-bar">
      {/* ── Top Row: Search + Toggle Advanced ── */}
      <div className="csb-top-row">
        <div className="csb-search-wrap">
          <SearchBar
            value={filters.search}
            placeholder="Search by company, role or location…"
            onSearch={(q) => onFilterChange({ search: q })}
            className="csb-search-field"
          />
        </div>

        <button
          className={`csb-advanced-toggle ${advancedOpen ? 'open' : ''}`}
          onClick={() => setAdvancedOpen((v) => !v)}
          aria-expanded={advancedOpen}
        >
          <SlidersHorizontal size={15} />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="csb-filter-badge">{activeFilterCount}</span>
          )}
          {advancedOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* ── Pill Quick-Filters (always visible): Type + Status ── */}
      <div className="csb-quick-filters">
        {/* Type */}
        <div className="filter-group">
          <Layers size={14} className="filter-group-icon" />
          <span className="filter-group-label">Type:</span>
          {TYPES.map((t) => (
            <button
              key={t}
              className={`filter-pill ${filters.type === t ? 'active' : ''}`}
              onClick={() => onFilterChange({ type: t })}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Status */}
        <div className="filter-group">
          <Activity size={14} className="filter-group-icon" />
          <span className="filter-group-label">Status:</span>
          {STATUSES.map((s) => (
            <button
              key={s}
              className={`filter-pill ${filters.status === s ? 'active' : ''} status-${s.toLowerCase()}-pill`}
              onClick={() => onFilterChange({ status: s })}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* ── Advanced Filter Panel: Branch + Package ── */}
      {advancedOpen && (
        <div className="csb-advanced-panel">
          <div className="csb-advanced-inner">
            {/* Branch Filter */}
            <div className="adv-filter-section">
              <div className="adv-filter-section__label">
                <GitBranch size={14} />
                <span>Branch / Stream</span>
              </div>
              <div className="adv-filter-section__chips">
                {BRANCHES.map((b) => (
                  <button
                    key={b}
                    className={`filter-pill filter-pill--sm ${filters.branch === b ? 'active' : ''}`}
                    onClick={() => onFilterChange({ branch: b })}
                  >
                    {b}
                  </button>
                ))}
                {filters.branch !== 'All' && (
                  <button className="adv-clear-btn" onClick={() => onFilterChange({ branch: 'All' })}>
                    <X size={12} /> Clear
                  </button>
                )}
              </div>
            </div>

            {/* Package Range Filter */}
            <div className="adv-filter-section">
              <div className="adv-filter-section__label">
                <BadgeDollarSign size={14} />
                <span>Package Range</span>
              </div>
              <div className="adv-filter-section__chips">
                {PACKAGES.map((p) => (
                  <button
                    key={p.value}
                    className={`filter-pill filter-pill--sm ${filters.package === p.value ? 'active' : ''}`}
                    onClick={() => onFilterChange({ package: p.value })}
                  >
                    {p.label}
                  </button>
                ))}
                {filters.package !== 'All' && (
                  <button className="adv-clear-btn" onClick={() => onFilterChange({ package: 'All' })}>
                    <X size={12} /> Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Meta Row: Result count + Clear All ── */}
      <div className="csb-meta-row">
        <p className="company-result-count">
          Showing <strong>{resultCount}</strong> of <strong>{totalCount}</strong> companies
          {activeFilterCount > 0 && (
            <span className="csb-active-filter-label"> · {activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''} active</span>
          )}
        </p>
        {hasAnyFilter && (
          <button className="csb-clear-all-btn" onClick={handleClearAll}>
            <X size={13} />
            Clear all
          </button>
        )}
      </div>
    </div>
  );
};

export { PACKAGES };
export default CompanySearch;

