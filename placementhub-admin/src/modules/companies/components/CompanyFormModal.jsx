import React, { useState, useEffect } from 'react';
import {
  Building2, Globe, Briefcase, MapPin, Calendar, Award,
  Plus, X, Save, User, Mail, DollarSign, ListOrdered
} from 'lucide-react';
import { Modal, Input, Select, Button } from '../../../components';
import './CompanyFormModal.css';

const ALL_DEPTS = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];

const statusOptions = [
  { value: 'Upcoming', label: 'Upcoming Drive' },
  { value: 'Active Drive', label: 'Active Drive' },
  { value: 'Closed', label: 'Drive Closed' },
];

export const CompanyFormModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const isEdit = Boolean(initialData);

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    industry: 'Product & Tech',
    website: '',
    role: '',
    ctc: '12.0',
    baseSalary: '₹9.0 LPA',
    location: 'Bengaluru',
    eligibilityCgpa: '7.5',
    maxBacklogs: '0',
    eligibleDepts: ['CSE', 'IT'],
    status: 'Upcoming',
    driveDate: '',
    deadline: '',
    jobDescription: '',
    contactPerson: '',
    contactEmail: '',
    requiredSkills: [],
    hiringRounds: []
  });

  const [skillInput, setSkillInput] = useState('');
  const [roundInput, setRoundInput] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        code: initialData.code || '',
        industry: initialData.industry || 'Product & Tech',
        website: initialData.website || '',
        role: initialData.role || '',
        ctc: initialData.ctc ? String(initialData.ctc) : '12.0',
        baseSalary: initialData.baseSalary || '',
        location: initialData.location || 'Bengaluru',
        eligibilityCgpa: initialData.eligibilityCgpa ? String(initialData.eligibilityCgpa) : '7.5',
        maxBacklogs: initialData.maxBacklogs !== undefined ? String(initialData.maxBacklogs) : '0',
        eligibleDepts: Array.isArray(initialData.eligibleDepts) ? initialData.eligibleDepts : ['CSE', 'IT'],
        status: initialData.status || 'Upcoming',
        driveDate: initialData.driveDate || '',
        deadline: initialData.deadline || '',
        jobDescription: initialData.jobDescription || '',
        contactPerson: initialData.contactPerson || '',
        contactEmail: initialData.contactEmail || '',
        requiredSkills: Array.isArray(initialData.requiredSkills) ? initialData.requiredSkills : [],
        hiringRounds: Array.isArray(initialData.hiringRounds) ? initialData.hiringRounds : []
      });
    } else {
      setFormData({
        name: '',
        code: '',
        industry: 'Product & Tech',
        website: 'https://',
        role: 'Software Development Engineer',
        ctc: '14.0',
        baseSalary: '₹10.0 LPA',
        location: 'Bengaluru / Hybrid',
        eligibilityCgpa: '7.5',
        maxBacklogs: '0',
        eligibleDepts: ['CSE', 'IT', 'ECE'],
        status: 'Upcoming',
        driveDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
        deadline: new Date(Date.now() + 10 * 86400000).toISOString().split('T')[0],
        jobDescription: 'Software engineering position requiring strong foundation in programming and problem solving.',
        contactPerson: 'HR Campus Manager',
        contactEmail: 'campus-hiring@company.com',
        requiredSkills: ['Problem Solving', 'Data Structures', 'Java/Python'],
        hiringRounds: ['Online Assessment', 'Technical Interview 1', 'HR Round']
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleDeptToggle = (dept) => {
    setFormData((prev) => {
      const exists = prev.eligibleDepts.includes(dept);
      const updated = exists
        ? prev.eligibleDepts.filter((d) => d !== dept)
        : [...prev.eligibleDepts, dept];
      return { ...prev, eligibleDepts: updated };
    });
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

  const handleAddRound = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      if (!roundInput.trim()) return;
      setFormData((prev) => ({ ...prev, hiringRounds: [...prev.hiringRounds, roundInput.trim()] }));
      setRoundInput('');
    }
  };

  const handleRemoveRound = (index) => {
    setFormData((prev) => ({ ...prev, hiringRounds: prev.hiringRounds.filter((_, i) => i !== index) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.role.trim()) {
      alert('Company Name and Role Title are required.');
      return;
    }
    onSubmit({
      ...formData,
      ctc: parseFloat(formData.ctc) || 10.0,
      eligibilityCgpa: parseFloat(formData.eligibilityCgpa) || 7.0,
      maxBacklogs: parseInt(formData.maxBacklogs, 10) || 0
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? `Edit Drive — ${initialData?.name}` : 'Register New Campus Recruitment Drive'}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={handleSubmit}>
            {isEdit ? 'Save Changes' : 'Publish Recruitment Drive'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="company-form-body">
        {/* Basic Info */}
        <div className="company-form-grid-2">
          <Input
            label="Company Name *"
            placeholder="e.g. Google Inc."
            leftIcon={<Building2 size={16} />}
            value={formData.name}
            onChange={handleChange('name')}
            required
          />
          <Input
            label="Short Code / Stock Ticker"
            placeholder="e.g. GOOG"
            value={formData.code}
            onChange={handleChange('code')}
          />
        </div>

        <div className="company-form-grid-2">
          <Input
            label="Role Title *"
            placeholder="e.g. Software Development Engineer"
            leftIcon={<Briefcase size={16} />}
            value={formData.role}
            onChange={handleChange('role')}
            required
          />
          <Input
            label="Industry / Domain"
            placeholder="e.g. Product & Tech / Fintech"
            value={formData.industry}
            onChange={handleChange('industry')}
          />
        </div>

        {/* Package & Locations */}
        <div className="company-form-grid-3">
          <Input
            label="Annual Package (CTC in LPA) *"
            type="number"
            step="0.1"
            placeholder="14.0"
            leftIcon={<DollarSign size={16} />}
            value={formData.ctc}
            onChange={handleChange('ctc')}
            required
          />
          <Input
            label="Base Salary"
            placeholder="e.g. ₹10.0 LPA"
            value={formData.baseSalary}
            onChange={handleChange('baseSalary')}
          />
          <Input
            label="Job Location(s)"
            placeholder="e.g. Bengaluru / Remote"
            leftIcon={<MapPin size={16} />}
            value={formData.location}
            onChange={handleChange('location')}
          />
        </div>

        {/* Dates & Status */}
        <div className="company-form-grid-3">
          <Input
            label="Drive Date"
            type="date"
            leftIcon={<Calendar size={16} />}
            value={formData.driveDate}
            onChange={handleChange('driveDate')}
          />
          <Input
            label="Registration Deadline"
            type="date"
            leftIcon={<Calendar size={16} />}
            value={formData.deadline}
            onChange={handleChange('deadline')}
          />
          <Select
            label="Drive Status"
            options={statusOptions}
            value={formData.status}
            onChange={handleChange('status')}
          />
        </div>

        {/* Eligibility Criteria */}
        <div className="company-form-grid-2">
          <Input
            label="Minimum Eligibility CGPA"
            type="number"
            step="0.1"
            placeholder="7.5"
            leftIcon={<Award size={16} />}
            value={formData.eligibilityCgpa}
            onChange={handleChange('eligibilityCgpa')}
          />
          <Input
            label="Max Allowed Active Backlogs"
            type="number"
            placeholder="0"
            value={formData.maxBacklogs}
            onChange={handleChange('maxBacklogs')}
          />
        </div>

        {/* Eligible Departments */}
        <div>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', display: 'block', marginBottom: '0.375rem' }}>
            Eligible Student Departments
          </label>
          <div className="dept-checkbox-group">
            {ALL_DEPTS.map((dept) => (
              <label key={dept} className="dept-checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.eligibleDepts.includes(dept)}
                  onChange={() => handleDeptToggle(dept)}
                />
                <span>{dept}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Hiring Process Rounds */}
        <div>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', display: 'block', marginBottom: '0.375rem' }}>
            Recruitment & Hiring Rounds Sequence
          </label>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Input
              placeholder="e.g. Online Assessment (2 Problems)..."
              value={roundInput}
              onChange={(e) => setRoundInput(e.target.value)}
              onKeyDown={handleAddRound}
            />
            <Button type="button" variant="secondary" onClick={handleAddRound} leftIcon={<Plus size={16} />}>
              Add Round
            </Button>
          </div>

          <div className="rounds-list-container">
            {formData.hiringRounds.map((round, idx) => (
              <div key={idx} className="round-input-item" style={{ fontSize: '0.8125rem', padding: '0.4rem 0.75rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                <span style={{ fontWeight: 700, color: 'var(--primary)' }}>Round {idx + 1}:</span>
                <span style={{ flex: 1, color: 'var(--text-primary)' }}>{round}</span>
                <button type="button" onClick={() => handleRemoveRound(idx)} style={{ cursor: 'pointer', border: 'none', background: 'none', color: 'var(--danger)' }}>
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Required Skills Chip Input */}
        <div>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', display: 'block', marginBottom: '0.375rem' }}>
            Required Skills & Tech Stack
          </label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Input
              placeholder="Type required skill (e.g. Data Structures)..."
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

        {/* HR Contact Info */}
        <div className="company-form-grid-2">
          <Input
            label="HR Contact Person"
            placeholder="e.g. Sarah Jenkins (Recruiter)"
            leftIcon={<User size={16} />}
            value={formData.contactPerson}
            onChange={handleChange('contactPerson')}
          />
          <Input
            label="HR Contact Email"
            type="email"
            placeholder="e.g. campus@company.com"
            leftIcon={<Mail size={16} />}
            value={formData.contactEmail}
            onChange={handleChange('contactEmail')}
          />
        </div>
      </form>
    </Modal>
  );
};

export default CompanyFormModal;
