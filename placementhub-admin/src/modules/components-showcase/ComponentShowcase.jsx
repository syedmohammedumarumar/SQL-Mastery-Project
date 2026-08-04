import React, { useState } from 'react';
import {
  Button,
  Input,
  Select,
  Modal,
  Loader,
  Skeleton,
  Pagination,
  SearchBar,
  EmptyState,
  ErrorState,
  Breadcrumb,
  DataTable
} from '../../components';
import { useNotification } from '../../context/NotificationContext';
import { Layers, Mail, Plus, Trash2, Filter, Sparkles, CheckCircle2 } from 'lucide-react';
import './ComponentShowcase.css';

export const ComponentShowcase = () => {
  const { addNotification } = useNotification();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [selectValue, setSelectValue] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [selectedRows, setSelectedRows] = useState([]);
  const [sortColumn, setSortColumn] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');

  // Dummy Student Data for DataTable demo
  const sampleStudents = [
    { id: 1, name: 'Aarav Sharma', email: 'aarav@college.edu', branch: 'CSE', cgpa: 8.9, status: 'Placed' },
    { id: 2, name: 'Priya Patel', email: 'priya@college.edu', branch: 'ECE', cgpa: 9.2, status: 'Eligible' },
    { id: 3, name: 'Rohan Mehta', email: 'rohan@college.edu', branch: 'MECH', cgpa: 7.8, status: 'Registered' },
    { id: 4, name: 'Sneha Verma', email: 'sneha@college.edu', branch: 'CSE', cgpa: 9.5, status: 'Placed' },
    { id: 5, name: 'Vikram Singh', email: 'vikram@college.edu', branch: 'CIVIL', cgpa: 8.1, status: 'In Process' },
    { id: 6, name: 'Ananya Gupta', email: 'ananya@college.edu', branch: 'IT', cgpa: 8.7, status: 'Eligible' }
  ];

  const columns = [
    { key: 'name', header: 'Student Name', sortable: true },
    { key: 'email', header: 'Email Address' },
    { key: 'branch', header: 'Branch', sortable: true },
    { key: 'cgpa', header: 'CGPA', sortable: true },
    {
      key: 'status',
      header: 'Placement Status',
      render: (status) => (
        <span
          style={{
            padding: '0.2rem 0.6rem',
            borderRadius: '9999px',
            fontSize: '0.75rem',
            fontWeight: 600,
            backgroundColor: status === 'Placed' ? 'var(--success-bg)' : 'var(--primary-light)',
            color: status === 'Placed' ? 'var(--success)' : 'var(--primary)'
          }}
        >
          {status}
        </span>
      )
    }
  ];

  const selectOptions = [
    { value: 'cse', label: 'Computer Science & Engineering', icon: <Layers size={14} /> },
    { value: 'ece', label: 'Electronics & Communication', icon: <Layers size={14} /> },
    { value: 'me', label: 'Mechanical Engineering', icon: <Layers size={14} /> },
    { value: 'ce', label: 'Civil Engineering', icon: <Layers size={14} /> }
  ];

  const handleToggleSelectRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === sampleStudents.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(sampleStudents.map((s) => s.id));
    }
  };

  return (
    <div className="showcase-container">
      {/* Header */}
      <div className="showcase-header">
        <Breadcrumb
          items={[
            { label: 'UI System', path: '/components' },
            { label: 'Global Component Library' }
          ]}
        />
        <h1 className="showcase-title" style={{ marginTop: '0.75rem' }}>
          <Sparkles color="var(--primary)" /> PlacementHub Global Component Library
        </h1>
        <p className="showcase-subtitle">
          Phase 1B complete interactive design system reference with dark & light theme tokens.
        </p>
      </div>

      {/* 1. Buttons */}
      <div className="showcase-section">
        <h2 className="showcase-section-title">1. Button Component</h2>
        <div className="showcase-row">
          <Button variant="primary" leftIcon={<Plus size={16} />}>Primary Action</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost Button</Button>
          <Button variant="danger" leftIcon={<Trash2 size={16} />}>Delete Record</Button>
          <Button variant="success" leftIcon={<CheckCircle2 size={16} />}>Approve</Button>
        </div>
        <div className="showcase-row">
          <Button size="sm">Small Button</Button>
          <Button size="md">Medium Button</Button>
          <Button size="lg">Large Button</Button>
          <Button isLoading loadingText="Saving changes...">Save</Button>
          <Button disabled>Disabled Button</Button>
        </div>
      </div>

      {/* 2. Inputs & Select */}
      <div className="showcase-section">
        <h2 className="showcase-section-title">2. Input & Select Components</h2>
        <div className="showcase-row">
          <div className="showcase-card">
            <Input
              label="Student Email"
              placeholder="e.g. john@university.edu"
              leftIcon={<Mail size={16} />}
              clearable
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              helperText="Enter a valid university email"
            />
          </div>

          <div className="showcase-card">
            <Input
              label="Registration ID"
              placeholder="e.g. REG-2026-99"
              error={inputValue.length > 0 && !inputValue.includes('@') ? 'Invalid format' : ''}
              required
            />
          </div>

          <div className="showcase-card">
            <Select
              label="Department / Branch"
              placeholder="Select student department..."
              options={selectOptions}
              value={selectValue}
              onChange={setSelectValue}
              searchable
              clearable
              required
            />
          </div>
        </div>
      </div>

      {/* 3. Search & Pagination */}
      <div className="showcase-section">
        <h2 className="showcase-section-title">3. SearchBar & Pagination</h2>
        <div className="showcase-row">
          <SearchBar
            placeholder="Search students by name, email, or USN..."
            onSearch={(val) => console.log('Searching:', val)}
            filterComponent={<Button variant="outline" leftIcon={<Filter size={16} />}>Filter</Button>}
          />
        </div>
        <Pagination
          currentPage={currentPage}
          totalItems={45}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
        />
      </div>

      {/* 4. Data Table */}
      <div className="showcase-section">
        <h2 className="showcase-section-title">4. Integrated DataTable Component</h2>
        <DataTable
          columns={columns}
          data={sampleStudents}
          keyField="id"
          selectedRows={selectedRows}
          onSelectRow={handleToggleSelectRow}
          onSelectAll={handleSelectAll}
          sortColumn={sortColumn}
          sortDirection={sortDirection}
          onSort={(key) => {
            setSortColumn(key);
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
          }}
          onSearch={(term) => console.log('Table Search:', term)}
          bulkActions={
            <Button
              size="sm"
              variant="danger"
              onClick={() => {
                addNotification(`Deleted ${selectedRows.length} selected students`, 'error');
                setSelectedRows([]);
              }}
            >
              Delete Selected
            </Button>
          }
          page={currentPage}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
        />
      </div>

      {/* 5. Modal & Toasts */}
      <div className="showcase-section">
        <h2 className="showcase-section-title">5. Modal & Toast Notifications</h2>
        <div className="showcase-row">
          <Button onClick={() => setIsModalOpen(true)}>Open Modal Dialog</Button>
          <Button
            variant="success"
            onClick={() => addNotification('Operation completed successfully!', 'success')}
          >
            Trigger Success Toast
          </Button>
          <Button
            variant="danger"
            onClick={() => addNotification('Failed to update student record.', 'error')}
          >
            Trigger Error Toast
          </Button>
          <Button
            variant="secondary"
            onClick={() => addNotification('Scheduled campus drive coming up tomorrow.', 'info')}
          >
            Trigger Info Toast
          </Button>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Add New Student"
          subtitle="Fill in student details to enroll them into PlacementHub."
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  addNotification('Student enrolled successfully!', 'success');
                  setIsModalOpen(false);
                }}
              >
                Submit Student
              </Button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Input label="Full Name" placeholder="e.g. Rahul Sharma" required />
            <Input label="Email" placeholder="e.g. rahul@college.edu" required />
            <Select label="Branch" options={selectOptions} placeholder="Choose branch" />
          </div>
        </Modal>
      </div>

      {/* 6. Loader & Skeleton */}
      <div className="showcase-section">
        <h2 className="showcase-section-title">6. Loader & Skeleton States</h2>
        <div className="showcase-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <Loader size="sm" />
            <Loader size="md" />
            <Loader size="lg" />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%' }}>
          <Skeleton variant="rect" height="20px" width="40%" />
          <Skeleton variant="text" width="100%" />
          <Skeleton variant="text" width="80%" />
        </div>
      </div>

      {/* 7. Empty & Error States */}
      <div className="showcase-section">
        <h2 className="showcase-section-title">7. Empty State & Error State</h2>
        <div className="showcase-row">
          <div className="showcase-card">
            <EmptyState
              title="No Placements Recorded"
              description="No student has been placed in this batch yet."
              actionLabel="Add Placement Record"
              onAction={() => addNotification('Add Placement clicked', 'info')}
            />
          </div>
          <div className="showcase-card">
            <ErrorState
              errorCode="500"
              title="Server Connection Timeout"
              message="Could not reach the PlacementHub API server. Check network settings."
              onRetry={() => addNotification('Retrying connection...', 'info')}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComponentShowcase;
