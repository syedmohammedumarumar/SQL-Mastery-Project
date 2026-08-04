import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Hash, Award, Plus, X, Link as LinkIcon, Save } from 'lucide-react';
import { Modal, Input, Select, Button } from '../../../components';
import './StudentFormModal.css';

const departmentOptions = [
  { value: 'CSE', label: 'Computer Science (CSE)' },
  { value: 'IT', label: 'Information Tech (IT)' },
  { value: 'ECE', label: 'Electronics (ECE)' },
  { value: 'EEE', label: 'Electrical (EEE)' },
  { value: 'MECH', label: 'Mechanical (MECH)' },
  { value: 'CIVIL', label: 'Civil Eng (CIVIL)' },
];

const statusOptions = [
  { value: 'Unplaced', label: 'Unplaced' },
  { value: 'In Process', label: 'In Selection Process' },
  { value: 'Placed', label: 'Placed' },
];

const batchOptions = [
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
  { value: '2024', label: '2024' },
];

export const StudentFormModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const isEdit = Boolean(initialData);

  const [formData, setFormData] = useState({
    usn: '',
    name: '',
    email: '',
    phone: '',
    department: 'CSE',
    batch: '2026',
    cgpa: '8.0',
    backlogs: '0',
    status: 'Unplaced',
    companyPlaced: '',
    resumeUrl: '',
    githubUrl: '',
    linkedinUrl: '',
    skills: []
  });

  const [skillInput, setSkillInput] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        usn: initialData.usn || '',
        name: initialData.name || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        department: initialData.department || 'CSE',
        batch: initialData.batch || '2026',
        cgpa: initialData.cgpa ? String(initialData.cgpa) : '8.0',
        backlogs: initialData.backlogs !== undefined ? String(initialData.backlogs) : '0',
        status: initialData.status || 'Unplaced',
        companyPlaced: initialData.companyPlaced || '',
        resumeUrl: initialData.resumeUrl || '',
        githubUrl: initialData.githubUrl || '',
        linkedinUrl: initialData.linkedinUrl || '',
        skills: Array.isArray(initialData.skills) ? initialData.skills : []
      });
    } else {
      setFormData({
        usn: '',
        name: '',
        email: '',
        phone: '',
        department: 'CSE',
        batch: '2026',
        cgpa: '8.0',
        backlogs: '0',
        status: 'Unplaced',
        companyPlaced: '',
        resumeUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        githubUrl: 'https://github.com',
        linkedinUrl: 'https://linkedin.com',
        skills: ['Java', 'React', 'Problem Solving']
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (field) => (e) => {
    const val = (e && e.target !== undefined) ? e.target.value : e;
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleAddSkill = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      if (!skillInput.trim()) return;
      if (!formData.skills.includes(skillInput.trim())) {
        setFormData((prev) => ({ ...prev, skills: [...prev.skills, skillInput.trim()] }));
      }
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.usn.trim() || !formData.email.trim()) {
      alert('Please fill in required fields (Name, USN, Email).');
      return;
    }
    onSubmit({
      ...formData,
      cgpa: parseFloat(formData.cgpa) || 8.0,
      backlogs: parseInt(formData.backlogs, 10) || 0
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? `Edit Student — ${initialData?.name}` : 'Register New Student'}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={handleSubmit}>
            {isEdit ? 'Save Changes' : 'Register Student'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="student-form-body">
        <div className="student-form-grid-2">
          <Input
            label="Student Full Name *"
            placeholder="e.g. Aarav Sharma"
            leftIcon={<User size={16} />}
            value={formData.name}
            onChange={handleChange('name')}
            required
          />
          <Input
            label="USN / Roll Number *"
            placeholder="e.g. 1PH22CS001"
            leftIcon={<Hash size={16} />}
            value={formData.usn}
            onChange={handleChange('usn')}
            required
          />
        </div>

        <div className="student-form-grid-2">
          <Input
            label="Email Address *"
            type="email"
            placeholder="e.g. student@placementhub.edu"
            leftIcon={<Mail size={16} />}
            value={formData.email}
            onChange={handleChange('email')}
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="e.g. +91 98765 43210"
            leftIcon={<Phone size={16} />}
            value={formData.phone}
            onChange={handleChange('phone')}
          />
        </div>

        <div className="student-form-grid-3">
          <Select
            label="Department *"
            options={departmentOptions}
            value={formData.department}
            onChange={handleChange('department')}
          />
          <Select
            label="Graduation Batch *"
            options={batchOptions}
            value={formData.batch}
            onChange={handleChange('batch')}
          />
          <Input
            label="Current CGPA *"
            type="number"
            step="0.01"
            min="0"
            max="10"
            placeholder="e.g. 8.5"
            leftIcon={<Award size={16} />}
            value={formData.cgpa}
            onChange={handleChange('cgpa')}
            required
          />
        </div>

        <div className="student-form-grid-2">
          <Input
            label="Active Backlogs"
            type="number"
            min="0"
            placeholder="0"
            value={formData.backlogs}
            onChange={handleChange('backlogs')}
          />
          <Select
            label="Placement Status"
            options={statusOptions}
            value={formData.status}
            onChange={handleChange('status')}
          />
        </div>

        {formData.status === 'Placed' && (
          <Input
            label="Company & Package Placed"
            placeholder="e.g. Google (₹32.0 LPA)"
            value={formData.companyPlaced}
            onChange={handleChange('companyPlaced')}
          />
        )}

        {/* Skills Chip Input */}
        <div className="skills-input-wrapper">
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)' }}>
            Technical Skills & Frameworks
          </label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Input
              placeholder="Type a skill (e.g. React) and press Enter or Add..."
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={handleAddSkill}
            />
            <Button type="button" variant="secondary" onClick={handleAddSkill} leftIcon={<Plus size={16} />}>
              Add
            </Button>
          </div>

          <div className="skills-chips-container">
            {formData.skills.length === 0 ? (
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>No skills added yet.</span>
            ) : (
              formData.skills.map((skill, idx) => (
                <span key={idx} className="skill-chip">
                  {skill}
                  <button type="button" className="skill-chip-remove" onClick={() => handleRemoveSkill(skill)}>
                    <X size={12} />
                  </button>
                </span>
              ))
            )}
          </div>
        </div>

        {/* External Links */}
        <div className="student-form-grid-3">
          <Input
            label="Resume PDF URL"
            placeholder="https://..."
            leftIcon={<LinkIcon size={16} />}
            value={formData.resumeUrl}
            onChange={handleChange('resumeUrl')}
          />
          <Input
            label="GitHub Profile URL"
            placeholder="https://github.com/..."
            leftIcon={<LinkIcon size={16} />}
            value={formData.githubUrl}
            onChange={handleChange('githubUrl')}
          />
          <Input
            label="LinkedIn Profile URL"
            placeholder="https://linkedin.com/in/..."
            leftIcon={<LinkIcon size={16} />}
            value={formData.linkedinUrl}
            onChange={handleChange('linkedinUrl')}
          />
        </div>
      </form>
    </Modal>
  );
};

export default StudentFormModal;
