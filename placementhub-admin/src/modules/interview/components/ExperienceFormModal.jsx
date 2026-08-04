import React, { useState, useEffect } from 'react';
import {
  User, Building2, Briefcase, Hash, Plus, X, Save, HelpCircle
} from 'lucide-react';
import { Modal, Input, Select, Button } from '../../../components';
import './ExperienceFormModal.css';

const difficultyOptions = [
  { value: 'Easy', label: 'Easy' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Hard', label: 'Hard' },
];

const verdictOptions = [
  { value: 'Selected / Offer Received', label: 'Selected / Offer Received' },
  { value: 'Shortlisted for Next Round', label: 'Shortlisted for Next Round' },
  { value: 'Rejected at Technical Round', label: 'Rejected at Technical Round' },
  { value: 'Rejected at HR Round', label: 'Rejected at HR Round' },
];

const statusOptions = [
  { value: 'Approved', label: 'Approved (Publish Immediately)' },
  { value: 'Pending Review', label: 'Pending Admin Review' },
];

export const ExperienceFormModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const isEdit = Boolean(initialData);

  const [formData, setFormData] = useState({
    studentName: '',
    usn: '',
    company: '',
    role: '',
    verdict: 'Selected / Offer Received',
    difficulty: 'Medium',
    status: 'Approved',
    tips: '',
    technicalQuestions: [],
    codingQuestions: [],
    hrQuestions: []
  });

  const [techInput, setTechInput] = useState('');
  const [codingInput, setCodingInput] = useState('');
  const [hrInput, setHrInput] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        studentName: initialData.studentName || '',
        usn: initialData.usn || '',
        company: initialData.company || '',
        role: initialData.role || '',
        verdict: initialData.verdict || 'Selected / Offer Received',
        difficulty: initialData.difficulty || 'Medium',
        status: initialData.status || 'Approved',
        tips: initialData.tips || '',
        technicalQuestions: Array.isArray(initialData.technicalQuestions) ? initialData.technicalQuestions : [],
        codingQuestions: Array.isArray(initialData.codingQuestions) ? initialData.codingQuestions : [],
        hrQuestions: Array.isArray(initialData.hrQuestions) ? initialData.hrQuestions : []
      });
    } else {
      setFormData({
        studentName: '',
        usn: '1PH22CS',
        company: '',
        role: 'Software Development Engineer',
        verdict: 'Selected / Offer Received',
        difficulty: 'Medium',
        status: 'Approved',
        tips: 'Be calm and walk the interviewer through your approach before coding.',
        technicalQuestions: ['Explain OOP principles and polymorphism with a real example.'],
        codingQuestions: ['LeetCode 1: Two Sum'],
        hrQuestions: ['Tell me about a challenging situation in your team project.']
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleAddQuestion = (listField, inputValue, setInputFn) => (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      if (!inputValue.trim()) return;
      setFormData((prev) => ({
        ...prev,
        [listField]: [...prev[listField], inputValue.trim()]
      }));
      setInputFn('');
    }
  };

  const handleRemoveQuestion = (listField, index) => {
    setFormData((prev) => ({
      ...prev,
      [listField]: prev[listField].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.studentName.trim() || !formData.company.trim()) {
      alert('Student Name and Company Name are required.');
      return;
    }
    onSubmit(formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? `Edit Experience Log — ${initialData?.studentName}` : 'Add Student Interview Experience'}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={handleSubmit}>
            {isEdit ? 'Save Changes' : 'Save Experience'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="exp-form-body">
        <div className="exp-form-grid-2">
          <Input
            label="Student Name *"
            placeholder="e.g. Aarav Sharma"
            leftIcon={<User size={16} />}
            value={formData.studentName}
            onChange={handleChange('studentName')}
            required
          />
          <Input
            label="Student USN / Roll No *"
            placeholder="e.g. 1PH22CS001"
            leftIcon={<Hash size={16} />}
            value={formData.usn}
            onChange={handleChange('usn')}
            required
          />
        </div>

        <div className="exp-form-grid-2">
          <Input
            label="Target Company *"
            placeholder="e.g. Google Inc."
            leftIcon={<Building2 size={16} />}
            value={formData.company}
            onChange={handleChange('company')}
            required
          />
          <Input
            label="Role Title *"
            placeholder="e.g. SDE-1"
            leftIcon={<Briefcase size={16} />}
            value={formData.role}
            onChange={handleChange('role')}
            required
          />
        </div>

        <div className="exp-form-grid-3">
          <Select
            label="Interview Result / Verdict"
            options={verdictOptions}
            value={formData.verdict}
            onChange={handleChange('verdict')}
          />
          <Select
            label="Difficulty Level"
            options={difficultyOptions}
            value={formData.difficulty}
            onChange={handleChange('difficulty')}
          />
          <Select
            label="Moderation Status"
            options={statusOptions}
            value={formData.status}
            onChange={handleChange('status')}
          />
        </div>

        {/* Technical Questions */}
        <div className="questions-input-group">
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)' }}>
            Technical Questions Asked
          </label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Input
              placeholder="e.g. Explain garbage collection in Java..."
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={handleAddQuestion('technicalQuestions', techInput, setTechInput)}
            />
            <Button type="button" variant="secondary" onClick={handleAddQuestion('technicalQuestions', techInput, setTechInput)} leftIcon={<Plus size={16} />}>
              Add
            </Button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {formData.technicalQuestions.map((q, idx) => (
              <div key={idx} className="question-chip-item">
                <span style={{ flex: 1, color: 'var(--text-primary)' }}>{q}</span>
                <button type="button" onClick={() => handleRemoveQuestion('technicalQuestions', idx)} style={{ border: 'none', background: 'none', color: 'var(--danger)', cursor: 'pointer' }}>
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Coding Questions */}
        <div className="questions-input-group">
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)' }}>
            Coding / LeetCode Problems
          </label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Input
              placeholder="e.g. LeetCode 4: Median of Two Sorted Arrays..."
              value={codingInput}
              onChange={(e) => setCodingInput(e.target.value)}
              onKeyDown={handleAddQuestion('codingQuestions', codingInput, setCodingInput)}
            />
            <Button type="button" variant="secondary" onClick={handleAddQuestion('codingQuestions', codingInput, setCodingInput)} leftIcon={<Plus size={16} />}>
              Add
            </Button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {formData.codingQuestions.map((q, idx) => (
              <div key={idx} className="question-chip-item">
                <span style={{ flex: 1, color: 'var(--text-primary)' }}>{q}</span>
                <button type="button" onClick={() => handleRemoveQuestion('codingQuestions', idx)} style={{ border: 'none', background: 'none', color: 'var(--danger)', cursor: 'pointer' }}>
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* HR Questions */}
        <div className="questions-input-group">
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)' }}>
            HR & Behavioral Questions
          </label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Input
              placeholder="e.g. Why Google? Tell me about a time you had a conflict..."
              value={hrInput}
              onChange={(e) => setHrInput(e.target.value)}
              onKeyDown={handleAddQuestion('hrQuestions', hrInput, setHrInput)}
            />
            <Button type="button" variant="secondary" onClick={handleAddQuestion('hrQuestions', hrInput, setHrInput)} leftIcon={<Plus size={16} />}>
              Add
            </Button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {formData.hrQuestions.map((q, idx) => (
              <div key={idx} className="question-chip-item">
                <span style={{ flex: 1, color: 'var(--text-primary)' }}>{q}</span>
                <button type="button" onClick={() => handleRemoveQuestion('hrQuestions', idx)} style={{ border: 'none', background: 'none', color: 'var(--danger)', cursor: 'pointer' }}>
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Advice / Tips */}
        <div>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', display: 'block', marginBottom: '0.375rem' }}>
            Preparation Tips for Junior Students
          </label>
          <textarea
            value={formData.tips}
            onChange={handleChange('tips')}
            rows={3}
            placeholder="Share preparation advice, topics to focus on, and interview key takeaways..."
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

export default ExperienceFormModal;
