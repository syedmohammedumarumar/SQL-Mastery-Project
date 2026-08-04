import React, { useState, useEffect } from 'react';
import { ShieldCheck, Award, Plus, X, Save, CheckCircle2 } from 'lucide-react';
import { Modal, Input, Select, Button } from '../../../components';
import './RuleModal.css';

const deptOptions = [
  { value: 'CSE / IT', label: 'CSE / IT Departments' },
  { value: 'ECE / EEE', label: 'ECE / EEE Departments' },
  { value: 'MECH / CIVIL', label: 'MECH / CIVIL Departments' },
  { value: 'ALL', label: 'All Departments' },
];

export const RuleModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const isEdit = Boolean(initialData);

  const [formData, setFormData] = useState({
    name: '',
    dept: 'CSE / IT',
    minCgpa: '7.5',
    maxBacklogs: '0',
    minMockScore: '70',
    requireResumeApproval: true,
    status: 'Active',
    requiredSkills: []
  });

  const [skillInput, setSkillInput] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        dept: initialData.dept || 'CSE / IT',
        minCgpa: initialData.minCgpa ? String(initialData.minCgpa) : '7.5',
        maxBacklogs: initialData.maxBacklogs !== undefined ? String(initialData.maxBacklogs) : '0',
        minMockScore: initialData.minMockScore ? String(initialData.minMockScore) : '70',
        requireResumeApproval: initialData.requireResumeApproval ?? true,
        status: initialData.status || 'Active',
        requiredSkills: Array.isArray(initialData.requiredSkills) ? initialData.requiredSkills : []
      });
    } else {
      setFormData({
        name: '',
        dept: 'CSE / IT',
        minCgpa: '7.5',
        maxBacklogs: '0',
        minMockScore: '70',
        requireResumeApproval: true,
        status: 'Active',
        requiredSkills: ['Data Structures', 'System Design', 'Java/Python']
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleAddSkill = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      if (!skillInput.trim()) return;
      if (!formData.requiredSkills.includes(skillInput.trim())) {
        setFormData((prev) => ({ ...prev, requiredSkills: [...prev.requiredSkills, skillInput.trim()] }));
      }
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skill) => {
    setFormData((prev) => ({ ...prev, requiredSkills: prev.requiredSkills.filter((s) => s !== skill) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Rule Name is required.');
      return;
    }
    onSubmit({
      ...formData,
      minCgpa: parseFloat(formData.minCgpa) || 7.0,
      maxBacklogs: parseInt(formData.maxBacklogs, 10) || 0,
      minMockScore: parseInt(formData.minMockScore, 10) || 70
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? `Edit Readiness Rule — ${initialData?.name}` : 'Configure Placement Readiness Rule'}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={handleSubmit}>
            {isEdit ? 'Save Rule' : 'Publish Rule'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="rule-modal-body">
        <Input
          label="Rule Policy Name *"
          placeholder="e.g. Core Software Engineering (SDE) Rule"
          leftIcon={<ShieldCheck size={16} />}
          value={formData.name}
          onChange={handleChange('name')}
          required
        />

        <div className="rule-form-grid-2">
          <Select
            label="Target Department Group"
            options={deptOptions}
            value={formData.dept}
            onChange={handleChange('dept')}
          />
          <Input
            label="Minimum Cutoff CGPA"
            type="number"
            step="0.1"
            placeholder="7.5"
            leftIcon={<Award size={16} />}
            value={formData.minCgpa}
            onChange={handleChange('minCgpa')}
          />
        </div>

        <div className="rule-form-grid-2">
          <Input
            label="Max Allowed Active Backlogs"
            type="number"
            placeholder="0"
            value={formData.maxBacklogs}
            onChange={handleChange('maxBacklogs')}
          />
          <Input
            label="Min Mock Assessment Score (%)"
            type="number"
            placeholder="70"
            value={formData.minMockScore}
            onChange={handleChange('minMockScore')}
          />
        </div>

        {/* Require Resume Verification */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
          <input
            id="resumeReqCheck"
            type="checkbox"
            checked={formData.requireResumeApproval}
            onChange={(e) => setFormData((prev) => ({ ...prev, requireResumeApproval: e.target.checked }))}
          />
          <label htmlFor="resumeReqCheck" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', cursor: 'pointer' }}>
            Require Verified ATS Resume PDF for Campus Drive Eligibility
          </label>
        </div>

        {/* Mandatory Skills List */}
        <div>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', display: 'block', marginBottom: '0.375rem' }}>
            Mandatory Skill Benchmarks
          </label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Input
              placeholder="Add benchmark skill (e.g. System Design)..."
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={handleAddSkill}
            />
            <Button type="button" variant="secondary" onClick={handleAddSkill} leftIcon={<Plus size={16} />}>
              Add
            </Button>
          </div>

          <div className="skills-chips-container" style={{ marginTop: '0.5rem' }}>
            {formData.requiredSkills.map((sk, idx) => (
              <span key={idx} className="skill-chip">
                {sk}
                <button type="button" className="skill-chip-remove" onClick={() => handleRemoveSkill(sk)}>
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default RuleModal;
