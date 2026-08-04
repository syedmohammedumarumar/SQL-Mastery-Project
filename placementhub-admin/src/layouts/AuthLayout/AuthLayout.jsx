import React, { useContext } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { ShieldCheck, Sun, Moon } from 'lucide-react';
import { ThemeContext } from '../../context/ThemeContext';
import './AuthLayout.css';

export const AuthLayout = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="auth-layout-root">
      {/* Top right theme toggle */}
      <div className="auth-theme-switcher">
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={toggleTheme}
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </div>

      <div className="auth-card-container">
        {/* Header Logo */}
        <div className="auth-brand-header">
          <Link to="/" className="auth-brand-logo">
            <div className="auth-logo-badge">
              <ShieldCheck size={24} />
            </div>
            <span className="auth-brand-name">
              PlacementHub <span className="auth-admin-pill">Admin</span>
            </span>
          </Link>
          <p className="auth-brand-subtitle">
            Enterprise Campus Placement Management Console
          </p>
        </div>

        {/* Form Page Content */}
        <div className="auth-content">
          <Outlet />
        </div>

        {/* Footer */}
        <div className="auth-footer-text">
          &copy; {new Date().getFullYear()} PlacementHub CDC. Secured Enterprise Access.
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
