import React, { useState, useEffect, useContext } from 'react';
import {
  Settings, Sliders, Moon, Sun, Shield, Bell, Save, Plus,
  Trash2, User, Building2, Lock, CheckCircle2, ShieldCheck, Mail
} from 'lucide-react';
import { AdminContext } from '../../../../context/AdminContext';
import { ThemeContext } from '../../../../context/ThemeContext';
import { useNotification } from '../../../../context/NotificationContext';
import { Button, Input, Select, Table, Modal } from '../../../../components';
import { AdminRoleModal } from '../../components/AdminRoleModal';
import {
  getSystemSettings, saveSystemSettings,
  getAdminUsers, addAdminUser, deleteAdminUser
} from '../../../../services/settingsService';
import './GeneralSettings.css';

export const GeneralSettings = () => {
  const { setActivePageTitle } = useContext(AdminContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { addNotification } = useNotification();

  const [activeTab, setActiveTab] = useState('preferences'); // 'preferences' | 'theme' | 'roles'

  // Settings form state
  const [settingsForm, setSettingsForm] = useState(getSystemSettings());

  // Admin users state
  const [adminUsers, setAdminUsers] = useState(getAdminUsers());

  // Modals state
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  useEffect(() => {
    setActivePageTitle('System Settings & Admin Roles');
  }, [setActivePageTitle]);

  const handleSettingsChange = (field) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setSettingsForm((prev) => ({ ...prev, [field]: val }));
  };

  const handleSavePreferences = (e) => {
    e.preventDefault();
    saveSystemSettings(settingsForm);
    addNotification('System & portal preferences saved successfully!', 'success');
  };

  const handleSaveAdminUser = (userData) => {
    addAdminUser(userData);
    addNotification(`Granted admin access to ${userData.name}`, 'success');
    setAdminUsers(getAdminUsers());
  };

  const handleConfirmDeleteAdmin = () => {
    if (!userToDelete) return;
    deleteAdminUser(userToDelete.id);
    addNotification(`Removed admin account ${userToDelete.name}`, 'info');
    setIsDeleteOpen(false);
    setUserToDelete(null);
    setAdminUsers(getAdminUsers());
  };

  // Admin Users Table Columns
  const adminColumns = [
    {
      key: 'name',
      title: 'Admin User',
      render: (row) => (
        <div>
          <strong style={{ color: 'var(--text-primary)' }}>{row.name}</strong>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.email}</div>
        </div>
      )
    },
    {
      key: 'role',
      title: 'Role',
      render: (row) => (
        <span className="drive-badge badge-active">{row.role}</span>
      )
    },
    {
      key: 'department',
      title: 'Department',
      render: (row) => <span>{row.department}</span>
    },
    {
      key: 'permissions',
      title: 'Granted Module Permissions',
      render: (row) => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', maxWidth: '240px' }}>
          {row.permissions && row.permissions.map((p, i) => (
            <span key={i} className="skill-chip" style={{ fontSize: '0.7rem' }}>
              {p}
            </span>
          ))}
        </div>
      )
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (row) => (
        <button
          type="button"
          className="action-btn-icon danger"
          title="Revoke Admin Access"
          onClick={() => { setUserToDelete(row); setIsDeleteOpen(true); }}
          disabled={row.role === 'Super Admin'}
        >
          <Trash2 size={15} />
        </button>
      )
    }
  ];

  return (
    <div className="settings-page">
      {/* Header */}
      <div className="settings-header">
        <div className="settings-header-title">
          <h2>System Settings & Admin Roles</h2>
          <p>Manage portal preferences, notification email triggers, theme appearance, and admin user roles.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="lms-tabs-bar">
        <button
          type="button"
          className={`lms-tab-btn ${activeTab === 'preferences' ? 'active' : ''}`}
          onClick={() => setActiveTab('preferences')}
        >
          <Sliders size={16} /> Portal Preferences
        </button>

        <button
          type="button"
          className={`lms-tab-btn ${activeTab === 'theme' ? 'active' : ''}`}
          onClick={() => setActiveTab('theme')}
        >
          {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />} Appearance & Theme
        </button>

        <button
          type="button"
          className={`lms-tab-btn ${activeTab === 'roles' ? 'active' : ''}`}
          onClick={() => setActiveTab('roles')}
        >
          <Shield size={16} /> Admin Roles & Permissions ({adminUsers.length})
        </button>
      </div>

      {/* Tab 1: Portal Preferences & Email Triggers */}
      {activeTab === 'preferences' && (
        <form onSubmit={handleSavePreferences} className="settings-card">
          <div className="settings-section-title">
            <Building2 size={18} style={{ color: 'var(--primary)' }} />
            General Institute & Portal Settings
          </div>

          <div className="lms-form-grid-2">
            <Input
              label="Institute / College Name"
              placeholder="e.g. PlacementHub Institute of Technology"
              leftIcon={<Building2 size={16} />}
              value={settingsForm.collegeName}
              onChange={handleSettingsChange('collegeName')}
            />
            <Input
              label="Active Placement Batch Year"
              placeholder="2026"
              value={settingsForm.currentBatchYear}
              onChange={handleSettingsChange('currentBatchYear')}
            />
          </div>

          <div className="settings-section-title" style={{ marginTop: '0.5rem' }}>
            <Bell size={18} style={{ color: 'var(--primary)' }} />
            Email Notification Triggers
          </div>

          <div className="setting-toggle-row">
            <div>
              <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Student Registration Alerts</strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Send email notification to admin when new student signs up.</span>
            </div>
            <input
              type="checkbox"
              checked={settingsForm.emailAlertsStudentReg}
              onChange={handleSettingsChange('emailAlertsStudentReg')}
            />
          </div>

          <div className="setting-toggle-row">
            <div>
              <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Placement Drive Publication Alerts</strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Broadcast email notification to eligible students when a new drive opens.</span>
            </div>
            <input
              type="checkbox"
              checked={settingsForm.emailAlertsDrivePublished}
              onChange={handleSettingsChange('emailAlertsDrivePublished')}
            />
          </div>

          <div className="setting-toggle-row">
            <div>
              <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Discussion Forum Moderation Flags</strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Alert admins when a discussion post is flagged by students.</span>
            </div>
            <input
              type="checkbox"
              checked={settingsForm.emailAlertsModerationFlag}
              onChange={handleSettingsChange('emailAlertsModerationFlag')}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '0.5rem' }}>
            <Button type="submit" variant="primary" leftIcon={<Save size={16} />}>
              Save Preferences
            </Button>
          </div>
        </form>
      )}

      {/* Tab 2: Theme & Appearance */}
      {activeTab === 'theme' && (
        <div className="settings-card">
          <div className="settings-section-title">
            <Moon size={18} style={{ color: 'var(--primary)' }} />
            Appearance & Theme Customization
          </div>

          <div className="setting-toggle-row">
            <div>
              <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Current Theme Mode</strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Toggle between sleek dark theme and crisp light theme.</span>
            </div>
            <Button
              variant="secondary"
              leftIcon={theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              onClick={toggleTheme}
            >
              Switch to {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </Button>
          </div>
        </div>
      )}

      {/* Tab 3: Admin Roles & Permissions */}
      {activeTab === 'roles' && (
        <div className="disc-list-page" style={{ gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => setIsRoleModalOpen(true)}>
              Grant Admin Access
            </Button>
          </div>

          <div className="company-table-card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                  {adminColumns.map(col => (
                    <th key={col.key} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                      {col.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {adminUsers.map((row, idx) => (
                  <tr key={row.id || idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    {adminColumns.map(col => (
                      <td key={col.key} style={{ padding: '0.875rem 1rem', fontSize: '0.875rem', color: 'var(--text-primary)', verticalAlign: 'middle' }}>
                        {col.render ? col.render(row) : row[col.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Admin Role Modal */}
      {isRoleModalOpen && (
        <AdminRoleModal
          isOpen={isRoleModalOpen}
          onClose={() => setIsRoleModalOpen(false)}
          onSubmit={handleSaveAdminUser}
        />
      )}

      {/* Delete Admin Confirmation Modal */}
      {isDeleteOpen && (
        <Modal
          isOpen={isDeleteOpen}
          onClose={() => setIsDeleteOpen(false)}
          title="Revoke Admin Access"
          size="sm"
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsDeleteOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" leftIcon={<Trash2 size={16} />} onClick={handleConfirmDeleteAdmin}>
                Revoke Access
              </Button>
            </>
          }
        >
          <div style={{ padding: '0.5rem 0', color: 'var(--text-primary)', fontSize: '0.875rem' }}>
            Are you sure you want to revoke admin credentials for <strong>{userToDelete?.name}</strong>?
          </div>
        </Modal>
      )}
    </div>
  );
};

export default GeneralSettings;
