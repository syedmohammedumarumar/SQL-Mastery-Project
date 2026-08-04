import React, { useState, useEffect } from 'react';
import { MessageSquare, User, Hash, Pin, Save } from 'lucide-react';
import { Modal, Input, Select, Button } from '../../../components';
import './DiscussionFormModal.css';

const categoryOptions = [
  { value: 'Interview Prep', label: 'Interview Prep' },
  { value: 'Placement Drives', label: 'Placement Drives' },
  { value: 'DSA & Problem Solving', label: 'DSA & Problem Solving' },
  { value: 'Resume & ATS', label: 'Resume & ATS' },
  { value: 'General', label: 'General Topics' },
];

const statusOptions = [
  { value: 'Approved', label: 'Approved (Visible to Students)' },
  { value: 'Pending Review', label: 'Pending Review' },
];

export const DiscussionFormModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const isEdit = Boolean(initialData);

  const [formData, setFormData] = useState({
    author: 'Admin Placement Cell',
    usn: 'ADMIN-01',
    title: '',
    category: 'Placement Drives',
    status: 'Approved',
    isPinned: false,
    content: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        author: initialData.author || '',
        usn: initialData.usn || '',
        title: initialData.title || '',
        category: initialData.category || 'Placement Drives',
        status: initialData.status || 'Approved',
        isPinned: Boolean(initialData.isPinned),
        content: initialData.content || ''
      });
    } else {
      setFormData({
        author: 'Admin Placement Cell',
        usn: 'ADMIN-01',
        title: '',
        category: 'Placement Drives',
        status: 'Approved',
        isPinned: false,
        content: ''
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('Discussion Title and Body Content are required.');
      return;
    }
    onSubmit(formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? `Edit Thread — ${initialData?.title}` : 'Post Official Announcement / Discussion Thread'}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={handleSubmit}>
            {isEdit ? 'Save Changes' : 'Post Thread'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="disc-form-body">
        <Input
          label="Discussion Thread Title *"
          placeholder="e.g. Official Update regarding Google & Microsoft Drive Schedules"
          leftIcon={<MessageSquare size={16} />}
          value={formData.title}
          onChange={handleChange('title')}
          required
        />

        <div className="disc-form-grid-3">
          <Select
            label="Topic Category"
            options={categoryOptions}
            value={formData.category}
            onChange={handleChange('category')}
          />
          <Select
            label="Moderation Status"
            options={statusOptions}
            value={formData.status}
            onChange={handleChange('status')}
          />
          <Input
            label="Author Name"
            leftIcon={<User size={16} />}
            value={formData.author}
            onChange={handleChange('author')}
          />
        </div>

        {/* Pin to Top Checkbox */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
          <input
            id="pinCheck"
            type="checkbox"
            checked={formData.isPinned}
            onChange={(e) => setFormData((prev) => ({ ...prev, isPinned: e.target.checked }))}
          />
          <label htmlFor="pinCheck" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Pin size={15} style={{ color: 'var(--primary)' }} /> Pin this discussion thread to top of student forum
          </label>
        </div>

        <div>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', display: 'block', marginBottom: '0.375rem' }}>
            Thread Description & Body Content *
          </label>
          <textarea
            value={formData.content}
            onChange={handleChange('content')}
            rows={5}
            placeholder="Write details, guidelines, or discussion topic here..."
            required
            style={{
              width: '100%',
              padding: '0.625rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              fontFamily: 'inherit',
              fontSize: '0.875rem',
              outline: 'none'
            }}
          />
        </div>
      </form>
    </Modal>
  );
};

export default DiscussionFormModal;
