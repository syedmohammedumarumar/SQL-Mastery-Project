import React, { useState } from 'react';
import { User, Mail, ShieldCheck, Building2, Save } from 'lucide-react';
import { Modal, Input, Select, Button } from '../../../components';
import './AdminRoleModal.css';

const ALL_PERMISSIONS = [
  'Students', 'Companies', 'LMS', 'Interview',
  'Calendar', 'Readiness', 'Discussion', 'Reports', 'Settings'
];

const roleOptions = [
  { value: 'Super Admin', label: 'Super Admin (Full Control)' },
  { value: 'Placement Officer', label: 'Placement Officer' },
  { value: 'Department Coordinator', label: 'Department Coordinator' },
];

export const AdminRoleModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'Placement Cell',
    role: 'Placement Officer',
    permissions: ['Students', 'Companies', 'Calendar']
  });

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handlePermToggle = (perm) => {
    setFormData((prev) => {
      const exists = prev.permissions.includes(perm);
      const updated = exists ? prev.permissions.filter((p) => p !== perm) : [...prev.permissions, perm];
      return { ...prev, permissions: updated };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Name and Email address are required.');
      return;
    }
    onSubmit(formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Grant New Admin Access Account"
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={handleSubmit}>
            Create Admin User
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="role-modal-body">
        <Input
          label="Full Name *"
          placeholder="e.g. Dr. Ramesh Kumar"
          leftIcon={<User size={16} />}
          value={formData.name}
          onChange={handleChange('name')}
          required
        />

        <Input
          label="Email Address *"
          type="email"
          placeholder="e.g. ramesh.k@placementhub.edu"
          leftIcon={<Mail size={16} />}
          value={formData.email}
          onChange={handleChange('email')}
          required
        />

        <div className="lms-form-grid-2">
          <Input
            label="Department / Unit"
            placeholder="e.g. CDC & Corporate Relations"
            leftIcon={<Building2 size={16} />}
            value={formData.department}
            onChange={handleChange('department')}
          />
          <Select
            label="Admin Role Category"
            options={roleOptions}
            value={formData.role}
            onChange={handleChange('role')}
          />
        </div>

        <div>
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', display: 'block', marginBottom: '0.375rem' }}>
            Module Access Permissions
          </label>
          <div className="perm-checkbox-grid">
            {ALL_PERMISSIONS.map((perm) => (
              <label key={perm} className="perm-checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.permissions.includes(perm)}
                  onChange={() => handlePermToggle(perm)}
                />
                <span>{perm}</span>
              </label>
            ))}
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default AdminRoleModal;
