import React, { useState } from 'react';
import './EditProfileModal.css';
import { X, User, GraduationCap, Award, Phone, Mail, Globe, BookOpen } from 'lucide-react';

const EditProfileModal = ({ profile = {}, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: profile.name || '',
    usn: profile.usn || '',
    dept: profile.dept || 'Computer Science & Engineering',
    batch: profile.batch || '2026',
    email: profile.email || '',
    phone: profile.phone || '',
    cgpa: profile.cgpa || '',
    backlogs: profile.backlogs || '0',
    tenthPct: profile.tenthPct || '',
    twelfthPct: profile.twelfthPct || '',
    targetRole: profile.targetRole || '',
    bio: profile.bio || '',
    github: profile.github || '',
    linkedin: profile.linkedin || '',
    portfolio: profile.portfolio || ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.usn.trim()) newErrors.usn = 'USN / Roll Number is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSave(formData);
    }
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 99999 }}>
      <div className="modal-content glass fade-in" style={{ maxWidth: '680px', maxHeight: '88vh', overflowY: 'auto' }}>
        <div className="modal-header" style={{ padding: '1.25rem 1.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>Edit Placement Profile</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form" style={{ padding: '1.5rem 1.75rem', display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          {/* Section 1: Basic Details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label><User size={14} /> Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Syed Mohammed Umar"
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label><GraduationCap size={14} /> USN / Roll Number *</label>
              <input
                type="text"
                name="usn"
                value={formData.usn}
                onChange={handleChange}
                placeholder="e.g. 1PH22CS045"
              />
              {errors.usn && <span className="error-text">{errors.usn}</span>}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Department / Branch</label>
              <select name="dept" value={formData.dept} onChange={handleChange}>
                <option value="Computer Science & Engineering">Computer Science & Engineering (CSE)</option>
                <option value="Information Technology">Information Technology (IT)</option>
                <option value="Electronics & Communication">Electronics & Communication (ECE)</option>
                <option value="Electrical & Electronics">Electrical & Electronics (EEE)</option>
                <option value="Mechanical Engineering">Mechanical Engineering (MECH)</option>
                <option value="Civil Engineering">Civil Engineering (CIVIL)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Graduation Batch / Year</label>
              <select name="batch" value={formData.batch} onChange={handleChange}>
                <option value="2026">2026 Batch</option>
                <option value="2025">2025 Batch</option>
                <option value="2027">2027 Batch</option>
              </select>
            </div>
          </div>

          {/* Section 2: Academic Scores */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '0.75rem' }}>
            <div className="form-group">
              <label><Award size={14} /> CGPA</label>
              <input
                type="text"
                name="cgpa"
                value={formData.cgpa}
                onChange={handleChange}
                placeholder="e.g. 8.75"
              />
            </div>

            <div className="form-group">
              <label>Backlogs</label>
              <input
                type="number"
                name="backlogs"
                value={formData.backlogs}
                onChange={handleChange}
                placeholder="0"
                min="0"
              />
            </div>

            <div className="form-group">
              <label>10th %</label>
              <input
                type="text"
                name="tenthPct"
                value={formData.tenthPct}
                onChange={handleChange}
                placeholder="e.g. 94.5%"
              />
            </div>

            <div className="form-group">
              <label>12th / Dip %</label>
              <input
                type="text"
                name="twelfthPct"
                value={formData.twelfthPct}
                onChange={handleChange}
                placeholder="e.g. 91.2%"
              />
            </div>
          </div>

          {/* Section 3: Contact & Target Role */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label><Mail size={14} /> Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label><Phone size={14} /> Contact Phone Number</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
              />
            </div>
          </div>

          <div className="form-group">
            <label><BookOpen size={14} /> Target Placement Role / Designation</label>
            <input
              type="text"
              name="targetRole"
              value={formData.targetRole}
              onChange={handleChange}
              placeholder="e.g. Software Development Engineer (SDE-1)"
            />
          </div>

          <div className="form-group">
            <label>Professional Bio / Summary</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="3"
              placeholder="Brief summary of your skills, interests, and career goals..."
            />
          </div>

          {/* Section 4: Social & Portfolio Links */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
            <div className="form-group">
              <label><Globe size={14} /> GitHub URL</label>
              <input
                type="text"
                name="github"
                value={formData.github}
                onChange={handleChange}
                placeholder="https://github.com/username"
              />
            </div>

            <div className="form-group">
              <label><Globe size={14} /> LinkedIn URL</label>
              <input
                type="text"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/username"
              />
            </div>

            <div className="form-group">
              <label><Globe size={14} /> Portfolio URL</label>
              <input
                type="text"
                name="portfolio"
                value={formData.portfolio}
                onChange={handleChange}
                placeholder="https://yourportfolio.dev"
              />
            </div>
          </div>

          <div className="form-actions" style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Placement Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfileModal;
