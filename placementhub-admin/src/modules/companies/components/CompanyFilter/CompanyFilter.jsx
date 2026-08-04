import React from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { Input, Select, Button } from '../../../../components';
import './CompanyFilter.css';

const industryOptions = [
  { value: 'ALL', label: 'All Industries & Domains' },
  { value: 'Product & Tech', label: 'Product & Tech' },
  { value: 'Product & Cloud', label: 'Product & Cloud' },
  { value: 'E-Commerce & Cloud', label: 'E-Commerce & Cloud' },
  { value: 'Fintech & Investment Banking', label: 'Fintech & Finance' },
  { value: 'Semiconductor & Wireless', label: 'Semiconductor & VLSI' },
  { value: 'Automotive & EV Core', label: 'Automotive & Core Eng' },
];

const statusOptions = [
  { value: 'ALL', label: 'All Drive Statuses' },
  { value: 'Active Drive', label: 'Active Drives' },
  { value: 'Upcoming', label: 'Upcoming Drives' },
  { value: 'Closed', label: 'Closed / Completed' },
];

const minCtcOptions = [
  { value: '0', label: 'Any Package (LPA)' },
  { value: '30', label: '₹30.0+ LPA' },
  { value: '20', label: '₹20.0+ LPA' },
  { value: '15', label: '₹15.0+ LPA' },
  { value: '10', label: '₹10.0+ LPA' },
];

export const CompanyFilter = ({
  searchTerm,
  setSearchTerm,
  industry,
  setIndustry,
  status,
  setStatus,
  minCtc,
  setMinCtc,
  totalResults,
  onReset
}) => {
  const isFiltered = searchTerm || industry !== 'ALL' || status !== 'ALL' || minCtc !== '0';

  return (
    <div className="company-filter-bar">
      <div className="company-filter-top">
        <div className="company-search-wrap">
          <Input
            placeholder="Search company by name, role, tech stack (e.g. Google, SDE, React)..."
            leftIcon={<Search size={16} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            clearable
            onClear={() => setSearchTerm('')}
          />
        </div>
      </div>

      <div className="company-filter-grid">
        <Select
          label="Industry / Domain"
          options={industryOptions}
          value={industry}
          onChange={(val) => setIndustry(val && val.target ? val.target.value : val)}
        />

        <Select
          label="Placement Drive Status"
          options={statusOptions}
          value={status}
          onChange={(val) => setStatus(val && val.target ? val.target.value : val)}
        />

        <Select
          label="Minimum Package (CTC)"
          options={minCtcOptions}
          value={minCtc}
          onChange={(val) => setMinCtc(val && val.target ? val.target.value : val)}
        />
      </div>

      <div className="company-filter-actions">
        <span>
          Showing <strong>{totalResults}</strong> company drives
        </span>

        {isFiltered && (
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<RotateCcw size={14} />}
            onClick={onReset}
          >
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
};

export default CompanyFilter;
