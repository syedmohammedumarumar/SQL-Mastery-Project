import React, { useContext, useState } from 'react';
import {
  User, Lock, Mail, Phone, Building2, Save,
  RefreshCw, Eye, EyeOff, Camera, Clock,
  ShieldCheck, Info, KeyRound
} from 'lucide-react';
import { AuthContext } from '../../../../context/AuthContext';
import { useNotification } from '../../../../context/NotificationContext';
import { Input, Button } from '../../../../components';
import './AdminProfile.css';

// ── Password Strength Indicator ──────────────────────────────
const getStrength = (pass) => {
  if (!pass) return { score: 0, label: '', cls: '' };
  let score = 0;
  if (pass.length >= 8)  score++;
  if (pass.length >= 12) score++;
  if (/[A-Z]/.test(pass)) score++;
  if (/[0-9]/.test(pass)) score++;
  if (/[^A-Za-z0-9]/.test(pass)) score++;

  if (score <= 2) return { score, label: 'Weak', cls: 'strength-weak' };
  if (score <= 3) return { score, label: 'Medium', cls: 'strength-medium' };
  return { score, label: 'Strong', cls: 'strength-strong' };
};

const PasswordStrengthBar = ({ password }) => {
  const { score, label, cls } = getStrength(password);
  if (!password) return null;
  return (
    <div className="password-strength-bar-wrapper">
      <div className="password-strength-label">
        <span style={{ color: 'var(--text-muted)' }}>Password strength</span>
        <span style={{ color: score <= 2 ? 'var(--danger)' : score <= 3 ? 'var(--warning)' : 'var(--success)', fontWeight: 600 }}>
          {label}
        </span>
      </div>
      <div className="password-strength-track">
        <div
          className={`password-strength-fill ${cls}`}
          style={{ width: `${(score / 5) * 100}%` }}
        />
      </div>
    </div>
  );
};

// ── Main Component ────────────────────────────────────────────
export const AdminProfile = () => {
  const { user, updateProfile, changePassword, loading } = useContext(AuthContext);
  const { addNotification } = useNotification();

  const [activeTab, setActiveTab] = useState('profile');

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    department: user?.department || '',
    bio: user?.bio || 'PlacementHub Admin managing campus placement operations.'
  });

  // Password form state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false, new: false, confirm: false
  });

  const handleProfileChange = (field) => (e) => {
    setProfileForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    if (!profileForm.name.trim() || !profileForm.email.trim()) {
      addNotification('Name and Email fields are required.', 'error');
      return;
    }
    const ok = await updateProfile(profileForm);
    if (ok) addNotification('Profile information updated successfully!', 'success');
    else addNotification('Failed to update profile. Try again.', 'error');
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    const { currentPassword, newPassword, confirmPassword } = passwordForm;

    if (!currentPassword || !newPassword || !confirmPassword) {
      addNotification('All password fields are required.', 'error');
      return;
    }
    if (newPassword.length < 8) {
      addNotification('New password must be at least 8 characters.', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      addNotification("New passwords don't match.", 'error');
      return;
    }

    const ok = await changePassword(currentPassword, newPassword);
    if (ok) {
      addNotification('Password changed successfully! Keep it safe.', 'success');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } else {
      addNotification('Current password is incorrect. Try again.', 'error');
    }
  };

  const toggleShow = (field) =>
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));

  const eyeToggle = (field) => (
    <button
      type="button"
      onClick={() => toggleShow(field)}
      style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
      tabIndex={-1}
    >
      {showPasswords[field] ? <EyeOff size={16} /> : <Eye size={16} />}
    </button>
  );

  return (
    <div className="admin-profile-page">
      {/* ── Hero Header ── */}
      <div className="profile-hero-card">
        <div className="profile-avatar-wrapper">
          <div className="profile-avatar-circle">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
          </div>
          <button type="button" className="profile-avatar-edit-btn" aria-label="Change avatar">
            <Camera size={14} />
          </button>
        </div>

        <div className="profile-hero-info">
          <h1 className="profile-hero-name">{user?.name || 'Admin User'}</h1>
          <div className="profile-hero-role">
            <ShieldCheck size={15} />
            <span className="profile-role-badge">{user?.role || 'Super Admin'}</span>
          </div>
          <div className="profile-hero-meta">
            <span className="profile-hero-meta-item">
              <Mail size={13} /> {user?.email || 'admin@placementhub.com'}
            </span>
            <span className="profile-hero-meta-item">
              <Building2 size={13} /> {user?.department || 'Placement Cell'}
            </span>
            <span className="profile-hero-meta-item">
              <Clock size={13} /> Last login: {user?.lastLogin || 'Just now'}
            </span>
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="profile-tabs-container">
        <div className="profile-tabs-nav">
          <button
            type="button"
            className={`profile-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <User size={16} /> Profile Information
          </button>
          <button
            type="button"
            className={`profile-tab-btn ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <KeyRound size={16} /> Security & Password
          </button>
        </div>

        {/* ── Profile Tab ── */}
        {activeTab === 'profile' && (
          <form onSubmit={handleProfileSave} className="profile-tab-content">
            <div className="profile-section-heading">
              <User size={18} style={{ color: 'var(--primary)' }} />
              Personal Information
            </div>

            <div className="profile-form-grid">
              <Input
                label="Full Name"
                placeholder="e.g. Syed Mohammed Umar"
                leftIcon={<User size={16} />}
                value={profileForm.name}
                onChange={handleProfileChange('name')}
                required
                disabled={loading}
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="e.g. admin@placementhub.com"
                leftIcon={<Mail size={16} />}
                value={profileForm.email}
                onChange={handleProfileChange('email')}
                required
                disabled={loading}
              />
              <Input
                label="Phone Number"
                type="tel"
                placeholder="e.g. +91 98765 43210"
                leftIcon={<Phone size={16} />}
                value={profileForm.phone}
                onChange={handleProfileChange('phone')}
                disabled={loading}
              />
              <Input
                label="Department"
                placeholder="e.g. Placement Cell & CDC"
                leftIcon={<Building2 size={16} />}
                value={profileForm.department}
                onChange={handleProfileChange('department')}
                disabled={loading}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.375rem', color: 'var(--text-primary)' }}>
                Short Bio
              </label>
              <textarea
                value={profileForm.bio}
                onChange={handleProfileChange('bio')}
                disabled={loading}
                placeholder="Write a short description about your role and responsibilities..."
                rows={3}
                style={{
                  width: '100%',
                  padding: '0.625rem 0.75rem',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.875rem',
                  backgroundColor: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  outline: 'none',
                  resize: 'vertical',
                  transition: 'var(--transition)'
                }}
              />
            </div>

            <div className="profile-section-divider" />

            <div className="profile-actions-row">
              <Button
                type="button"
                variant="secondary"
                leftIcon={<RefreshCw size={15} />}
                onClick={() => setProfileForm({
                  name: user?.name || '',
                  email: user?.email || '',
                  phone: user?.phone || '',
                  department: user?.department || '',
                  bio: user?.bio || ''
                })}
                disabled={loading}
              >
                Reset Changes
              </Button>
              <Button
                type="submit"
                variant="primary"
                leftIcon={<Save size={15} />}
                isLoading={loading}
                loadingText="Saving..."
              >
                Save Profile
              </Button>
            </div>
          </form>
        )}

        {/* ── Security Tab ── */}
        {activeTab === 'security' && (
          <form onSubmit={handlePasswordSave} className="profile-tab-content">
            <div className="profile-section-heading">
              <Lock size={18} style={{ color: 'var(--primary)' }} />
              Change Admin Password
            </div>

            <div className="security-info-box">
              <Info size={16} style={{ flexShrink: 0, marginTop: '0.1rem' }} />
              <span>
                Use a strong password: at least 8 characters with a mix of uppercase, 
                lowercase, numbers, and special characters.
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Input
                label="Current Password"
                type={showPasswords.current ? 'text' : 'password'}
                placeholder="Enter your current password"
                leftIcon={<Lock size={16} />}
                rightIcon={eyeToggle('current')}
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm((p) => ({ ...p, currentPassword: e.target.value }))}
                disabled={loading}
                required
              />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <Input
                  label="New Password"
                  type={showPasswords.new ? 'text' : 'password'}
                  placeholder="Create a strong new password"
                  leftIcon={<KeyRound size={16} />}
                  rightIcon={eyeToggle('new')}
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm((p) => ({ ...p, newPassword: e.target.value }))}
                  disabled={loading}
                  required
                />
                <PasswordStrengthBar password={passwordForm.newPassword} />
              </div>

              <Input
                label="Confirm New Password"
                type={showPasswords.confirm ? 'text' : 'password'}
                placeholder="Re-enter your new password"
                leftIcon={<Lock size={16} />}
                rightIcon={eyeToggle('confirm')}
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                disabled={loading}
                required
                error={
                  passwordForm.confirmPassword &&
                  passwordForm.confirmPassword !== passwordForm.newPassword
                    ? "Passwords do not match"
                    : ''
                }
              />
            </div>

            <div className="profile-section-divider" />

            <div className="profile-actions-row">
              <Button
                type="button"
                variant="secondary"
                leftIcon={<RefreshCw size={15} />}
                onClick={() => setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })}
                disabled={loading}
              >
                Clear Fields
              </Button>
              <Button
                type="submit"
                variant="primary"
                leftIcon={<ShieldCheck size={15} />}
                isLoading={loading}
                loadingText="Updating Password..."
              >
                Update Password
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdminProfile;
