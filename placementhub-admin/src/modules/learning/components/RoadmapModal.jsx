import React, { useState, useEffect } from 'react';
import { BookOpen, Users, Clock, Plus, X, Save, Layers } from 'lucide-react';
import { Modal, Input, Select, Button } from '../../../components';
import './LMSModal.css';

const categoryOptions = [
  { value: 'Beginner Roadmap', label: 'Beginner Roadmap' },
  { value: 'Company Roadmap', label: 'Company Specific Roadmap' },
  { value: 'Skill Roadmap', label: 'Skill Specialization Roadmap' },
];

const statusOptions = [
  { value: 'Published', label: 'Published (Visible to Students)' },
  { value: 'Draft', label: 'Draft (Internal Admin Only)' },
];

export const RoadmapModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const isEdit = Boolean(initialData);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Beginner Roadmap',
    targetAudience: 'Batch of 2026',
    durationWeeks: '8',
    status: 'Published',
    description: '',
    modules: []
  });

  const [moduleInput, setModuleInput] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        category: initialData.category || 'Beginner Roadmap',
        targetAudience: initialData.targetAudience || 'Batch of 2026',
        durationWeeks: initialData.durationWeeks ? String(initialData.durationWeeks) : '8',
        status: initialData.status || 'Published',
        description: initialData.description || '',
        modules: Array.isArray(initialData.modules) ? initialData.modules : []
      });
    } else {
      setFormData({
        title: '',
        category: 'Beginner Roadmap',
        targetAudience: 'All Batch 2026 Engineering Students',
        durationWeeks: '8',
        status: 'Published',
        description: '',
        modules: ['Fundamentals & Environment Setup', 'Core Syntax & Logic Building', 'Data Structures Implementation']
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (field) => (e) => {
    const val = (e && e.target !== undefined) ? e.target.value : e;
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleAddModule = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      if (!moduleInput.trim()) return;
      setFormData((prev) => ({ ...prev, modules: [...prev.modules, moduleInput.trim()] }));
      setModuleInput('');
    }
  };

  const handleRemoveModule = (index) => {
    setFormData((prev) => ({ ...prev, modules: prev.modules.filter((_, i) => i !== index) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('Roadmap title is required.');
      return;
    }
    onSubmit({
      ...formData,
      durationWeeks: parseInt(formData.durationWeeks, 10) || 4,
      totalModules: formData.modules.length
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? `Edit Learning Roadmap — ${initialData?.title}` : 'Create New Learning Roadmap'}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={handleSubmit}>
            {isEdit ? 'Save Changes' : 'Publish Roadmap'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="lms-modal-body">
        <Input
          label="Roadmap Title *"
          placeholder="e.g. Amazon SDE Interview Preparation Guide"
          leftIcon={<BookOpen size={16} />}
          value={formData.title}
          onChange={handleChange('title')}
          required
        />

        <div className="lms-form-grid-3">
          <Select
            label="Roadmap Type"
            options={categoryOptions}
            value={formData.category}
            onChange={handleChange('category')}
          />
          <Input
            label="Estimated Duration (Weeks)"
            type="number"
            placeholder="8"
            leftIcon={<Clock size={16} />}
            value={formData.durationWeeks}
            onChange={handleChange('durationWeeks')}
          />
          <Select
            label="Status"
            options={statusOptions}
            value={formData.status}
            onChange={handleChange('status')}
          />
        </div>

        <Input
          label="Target Audience"
          placeholder="e.g. CSE / IT Final Year Students"
          leftIcon={<Users size={16} />}
          value={formData.targetAudience}
          onChange={handleChange('targetAudience')}
        />

        <div>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', display: 'block', marginBottom: '0.375rem' }}>
            Roadmap Overview Description
          </label>
          <textarea
            value={formData.description}
            onChange={handleChange('description')}
            rows={3}
            placeholder="Write a short summary describing the goals and outcomes of this study roadmap..."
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

        {/* Modules Builder */}
        <div>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', display: 'block', marginBottom: '0.375rem' }}>
            Roadmap Modules & Learning Steps
          </label>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Input
              placeholder="e.g. Module 1: Binary Search & Two Pointers..."
              value={moduleInput}
              onChange={(e) => setModuleInput(e.target.value)}
              onKeyDown={handleAddModule}
            />
            <Button type="button" variant="secondary" onClick={handleAddModule} leftIcon={<Plus size={16} />}>
              Add Step
            </Button>
          </div>

          <div className="modules-list-container">
            {formData.modules.map((mod, idx) => (
              <div key={idx} className="module-item-row">
                <Layers size={14} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                <span style={{ fontWeight: 700, color: 'var(--primary)' }}>Step {idx + 1}:</span>
                <span style={{ flex: 1, color: 'var(--text-primary)' }}>{mod}</span>
                <button type="button" onClick={() => handleRemoveModule(idx)} style={{ cursor: 'pointer', border: 'none', background: 'none', color: 'var(--danger)' }}>
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default RoadmapModal;
