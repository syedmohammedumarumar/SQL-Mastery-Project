import React, { useState, useEffect } from 'react';
import {
  Calendar, Clock, Building2, MapPin, Tag, Save, AlignLeft
} from 'lucide-react';
import { Modal, Input, Select, Button } from '../../../components';
import './EventFormModal.css';

const typeOptions = [
  { value: 'Placement Drive', label: 'Placement Drive Date' },
  { value: 'Pre-Placement Talk', label: 'Pre-Placement Talk (PPT)' },
  { value: 'Registration Deadline', label: 'Registration Deadline' },
  { value: 'Interview Round', label: 'Interview Assessment Round' },
];

const ALL_DEPTS = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];

export const EventFormModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const isEdit = Boolean(initialData);

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    type: 'Placement Drive',
    date: '',
    time: '09:00 AM - 05:00 PM',
    location: 'Main Auditorium',
    description: '',
    depts: ['CSE', 'IT', 'ECE']
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        company: initialData.company || '',
        type: initialData.type || 'Placement Drive',
        date: initialData.date || '',
        time: initialData.time || '09:00 AM - 05:00 PM',
        location: initialData.location || 'Main Auditorium',
        description: initialData.description || '',
        depts: Array.isArray(initialData.depts) ? initialData.depts : ['CSE', 'IT']
      });
    } else {
      setFormData({
        title: '',
        company: '',
        type: 'Placement Drive',
        date: new Date().toISOString().split('T')[0],
        time: '09:00 AM - 05:00 PM',
        location: 'CDC Seminar Hall / Virtual',
        description: '',
        depts: ['CSE', 'IT', 'ECE']
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleDeptToggle = (dept) => {
    setFormData((prev) => {
      const exists = prev.depts.includes(dept);
      const updated = exists ? prev.depts.filter((d) => d !== dept) : [...prev.depts, dept];
      return { ...prev, depts: updated };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.date.trim()) {
      alert('Event Title and Date are required.');
      return;
    }
    onSubmit(formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? `Edit Event — ${initialData?.title}` : 'Schedule Placement Calendar Event'}
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={handleSubmit}>
            {isEdit ? 'Save Changes' : 'Schedule Event'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="cal-modal-body">
        <Input
          label="Event Title *"
          placeholder="e.g. Google Campus Placement Drive 2026"
          leftIcon={<Calendar size={16} />}
          value={formData.title}
          onChange={handleChange('title')}
          required
        />

        <div className="cal-form-grid-2">
          <Input
            label="Company Name"
            placeholder="e.g. Google Inc."
            leftIcon={<Building2 size={16} />}
            value={formData.company}
            onChange={handleChange('company')}
          />
          <Select
            label="Event Category"
            options={typeOptions}
            value={formData.type}
            onChange={handleChange('type')}
          />
        </div>

        <div className="cal-form-grid-2">
          <Input
            label="Event Date *"
            type="date"
            leftIcon={<Calendar size={16} />}
            value={formData.date}
            onChange={handleChange('date')}
            required
          />
          <Input
            label="Time Slot / Deadline"
            placeholder="e.g. 09:00 AM - 05:00 PM"
            leftIcon={<Clock size={16} />}
            value={formData.time}
            onChange={handleChange('time')}
          />
        </div>

        <Input
          label="Venue / Meeting Link"
          placeholder="e.g. Main Auditorium / Zoom Link"
          leftIcon={<MapPin size={16} />}
          value={formData.location}
          onChange={handleChange('location')}
        />

        <div>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', display: 'block', marginBottom: '0.375rem' }}>
            Target Eligible Departments
          </label>
          <div className="dept-checkbox-group">
            {ALL_DEPTS.map((dept) => (
              <label key={dept} className="dept-checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.depts.includes(dept)}
                  onChange={() => handleDeptToggle(dept)}
                />
                <span>{dept}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', display: 'block', marginBottom: '0.375rem' }}>
            Event Description & Instructions
          </label>
          <textarea
            value={formData.description}
            onChange={handleChange('description')}
            rows={3}
            placeholder="Details about eligibility, documents required, and schedule..."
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

export default EventFormModal;
