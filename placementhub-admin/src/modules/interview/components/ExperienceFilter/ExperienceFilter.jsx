import React from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { Input, Select, Button } from '../../../../components';
import './ExperienceFilter.css';

const companyOptions = [
  { value: 'ALL', label: 'All Companies' },
  { value: 'Google Inc.', label: 'Google' },
  { value: 'Microsoft', label: 'Microsoft' },
  { value: 'Amazon', label: 'Amazon' },
  { value: 'Goldman Sachs', label: 'Goldman Sachs' },
  { value: 'Qualcomm', label: 'Qualcomm' },
];

const statusOptions = [
  { value: 'ALL', label: 'All Moderation Statuses' },
  { value: 'Approved', label: 'Approved (Visible to Students)' },
  { value: 'Pending Review', label: 'Pending Review' },
  { value: 'Flagged', label: 'Flagged / Needs Attention' },
];

const difficultyOptions = [
  { value: 'ALL', label: 'All Difficulties' },
  { value: 'Easy', label: 'Easy' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Hard', label: 'Hard' },
];

export const ExperienceFilter = ({
  searchTerm,
  setSearchTerm,
  company,
  setCompany,
  status,
  setStatus,
  difficulty,
  setDifficulty,
  totalResults,
  onReset
}) => {
  const isFiltered = searchTerm || company !== 'ALL' || status !== 'ALL' || difficulty !== 'ALL';

  return (
    <div className="exp-filter-bar">
      <div className="exp-filter-top">
        <div className="exp-search-wrap">
          <Input
            placeholder="Search experience by student name, USN, company, or question keyword..."
            leftIcon={<Search size={16} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            clearable
            onClear={() => setSearchTerm('')}
          />
        </div>
      </div>

      <div className="exp-filter-grid">
        <Select
          label="Target Company"
          options={companyOptions}
          value={company}
          onChange={(val) => setCompany(val && val.target ? val.target.value : val)}
        />

        <Select
          label="Moderation Status"
          options={statusOptions}
          value={status}
          onChange={(val) => setStatus(val && val.target ? val.target.value : val)}
        />

        <Select
          label="Interview Difficulty"
          options={difficultyOptions}
          value={difficulty}
          onChange={(val) => setDifficulty(val && val.target ? val.target.value : val)}
        />
      </div>

      <div className="exp-filter-actions">
        <span>
          Showing <strong>{totalResults}</strong> interview experience entries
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

export default ExperienceFilter;
