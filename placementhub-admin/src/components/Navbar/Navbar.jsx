import React, { useContext, useState, useRef, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import {
  Menu,
  Sun,
  Moon,
  Bell,
  User,
  Settings,
  LogOut,
  ChevronDown
} from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import { ThemeContext } from '../../context/ThemeContext';
import { AdminContext } from '../../context/AdminContext';
import { useNotification } from '../../context/NotificationContext';
import Breadcrumb from '../Breadcrumb';
import './Navbar.css';

const routeTitleMap = {
  '/dashboard': 'Placement Dashboard',
  '/components': 'UI Component Showcase',
  '/students': 'Student Management',
  '/companies': 'Company Management',
  '/learning': 'Learning Roadmaps & LMS',
  '/interview': 'Interview Experiences',
  '/calendar': 'Placement Calendar',
  '/readiness': 'Readiness AI Engine',
  '/discussion': 'Discussion Forum Moderation',
  '/reports': 'Reports & Analytics',
  '/settings': 'System Settings',
  '/profile': 'Admin Profile'
};

export const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { toggleMobileSidebar } = useContext(AdminContext);
  const { addNotification } = useNotification();
  const location = useLocation();
  const navigate = useNavigate();

  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentTitle = routeTitleMap[location.pathname] || 'Admin Console';

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    addNotification('Logged out successfully', 'info');
    navigate('/login');
  };

  return (
    <header className="navbar">
      {/* Left side: Mobile Toggle & Page Title */}
      <div className="navbar-left">
        <button
          type="button"
          className="navbar-mobile-toggle"
          onClick={toggleMobileSidebar}
          aria-label="Toggle mobile menu"
        >
          <Menu size={20} />
        </button>

        <div className="navbar-page-info">
          <h2 className="navbar-title">{currentTitle}</h2>
          <Breadcrumb
            showHome={false}
            items={[{ label: currentTitle }]}
          />
        </div>
      </div>

      {/* Right side: Quick actions & Profile */}
      <div className="navbar-right">
        {/* Theme Switcher */}
        <button
          type="button"
          className="navbar-icon-btn"
          onClick={toggleTheme}
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {/* Notification Bell */}
        <button
          type="button"
          className="navbar-icon-btn"
          onClick={() => addNotification('No new system unread notifications', 'info')}
          title="System Notifications"
        >
          <Bell size={18} />
          <span className="navbar-notification-dot" />
        </button>

        {/* User Profile Dropdown */}
        {user && (
          <div className="navbar-user-dropdown-container" ref={dropdownRef}>
            <div
              className="navbar-user-trigger"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
            >
              <div className="navbar-user-avatar-circle">
                {user.name ? user.name.charAt(0).toUpperCase() : 'A'}
              </div>
              <div className="navbar-user-details">
                <span className="navbar-user-name">{user.name}</span>
                <span className="navbar-user-role-badge">{user.role}</span>
              </div>
              <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
            </div>

            {userMenuOpen && (
              <div className="navbar-user-menu">
                <div className="navbar-menu-header">
                  <div className="navbar-menu-name">{user.name}</div>
                  <div className="navbar-menu-email">{user.email}</div>
                </div>

                <Link
                  to="/profile"
                  className="navbar-menu-item"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <User size={16} />
                  <span>My Profile</span>
                </Link>

                <Link
                  to="/settings"
                  className="navbar-menu-item"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <Settings size={16} />
                  <span>Account Settings</span>
                </Link>

                <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '0.25rem 0' }} />

                <button
                  type="button"
                  className="navbar-menu-item navbar-menu-item-danger"
                  onClick={handleLogout}
                >
                  <LogOut size={16} />
                  <span>Log Out</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
