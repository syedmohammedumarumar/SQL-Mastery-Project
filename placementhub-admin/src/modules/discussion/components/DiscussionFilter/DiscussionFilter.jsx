import React from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { Input, Select, Button } from '../../../../components';
import './DiscussionFilter.css';

const categoryOptions = [
  { value: 'ALL', label: 'All Discussion Categories' },
  { value: 'Interview Prep', label: 'Interview Prep' },
  { value: 'Placement Drives', label: 'Placement Drives' },
  { value: 'DSA & Problem Solving', label: 'DSA & Problem Solving' },
  { value: 'Resume & ATS', label: 'Resume & ATS' },
  { value: 'General', label: 'General Topics' },
];

const statusOptions = [
  { value: 'ALL', label: 'All Moderation Statuses' },
  { value: 'Approved', label: 'Approved Threads' },
  { value: 'Pending Review', label: 'Pending Review' },
  { value: 'Flagged', label: 'Flagged / Moderation Action Required' },
];

const pinnedOptions = [
  { value: 'ALL', label: 'All Threads' },
  { value: 'PINNED', label: 'Pinned Announcements Only' },
];

export const DiscussionFilter = ({
  searchTerm,
  setSearchTerm,
  category,
  setCategory,
  status,
  setStatus,
  pinnedFilter,
  setPinnedFilter,
  totalResults,
  onReset
}) => {
  const isFiltered = searchTerm || category !== 'ALL' || status !== 'ALL' || pinnedFilter !== 'ALL';

  return (
    <div className="disc-filter-bar">
      <div className="disc-filter-top">
        <div className="disc-search-wrap">
          <Input
            placeholder="Search discussion thread by question title, student name, or keyword..."
            leftIcon={<Search size={16} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            clearable
            onClear={() => setSearchTerm('')}
          />
        </div>
      </div>

      <div className="disc-filter-grid">
        <Select
          label="Category / Topic"
          options={categoryOptions}
          value={category}
          onChange={(val) => setCategory(val && val.target ? val.target.value : val)}
        />

        <Select
          label="Moderation Status"
          options={statusOptions}
          value={status}
          onChange={(val) => setStatus(val && val.target ? val.target.value : val)}
        />

        <Select
          label="Pinned Status"
          options={pinnedOptions}
          value={pinnedFilter}
          onChange={(val) => setPinnedFilter(val && val.target ? val.target.value : val)}
        />
      </div>

      <div className="disc-filter-actions">
        <span>
          Showing <strong>{totalResults}</strong> discussion threads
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

export default DiscussionFilter;
