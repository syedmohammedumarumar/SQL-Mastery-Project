import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Building2, Map, Users, Calendar,
  Target, MessageSquare, Bell, Menu, X, LogOut, User, Sun, Moon
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import './Navbar.css';

const navLinks = [
  { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
  { label: 'Companies', path: '/companies', icon: <Building2 size={18} /> },
  { label: 'Roadmaps', path: '/roadmaps/beginner', icon: <Map size={18} /> },
  { label: 'Experiences', path: '/experiences', icon: <Users size={18} /> },
  { label: 'Calendar', path: '/calendar', icon: <Calendar size={18} /> },
  { label: 'Readiness', path: '/readiness', icon: <Target size={18} /> },
  { label: 'Discussions', path: '/discussions', icon: <MessageSquare size={18} /> },
];

const Navbar = ({ onToggleSidebar, theme, onToggleTheme }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="navbar-hamburger" onClick={onToggleSidebar} aria-label="Toggle sidebar">
          <Menu size={22} />
        </button>
        <Link to="/dashboard" className="navbar-brand">
          <span className="navbar-brand-icon">🎓</span>
          <span className="navbar-brand-text">PlacementHub</span>
        </Link>
      </div>

      <nav className="navbar-links">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`navbar-link ${location.pathname.startsWith(link.path) ? 'active' : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="navbar-right">
        <button className="navbar-icon-btn" onClick={onToggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="navbar-icon-btn" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <div className="navbar-profile-wrap">
          <button
            className="navbar-avatar-btn"
            onClick={() => setProfileOpen((p) => !p)}
            aria-label="User menu"
          >
            <div className="navbar-avatar">
              {user?.name?.charAt(0).toUpperCase() || 'S'}
            </div>
          </button>
          {profileOpen && (
            <div className="navbar-dropdown">
              <div className="navbar-dropdown-info">
                <p className="navbar-dropdown-name">{user?.name || 'Student'}</p>
                <p className="navbar-dropdown-email">{user?.email}</p>
              </div>
              <hr className="navbar-dropdown-divider" />
              <Link to="/profile" className="navbar-dropdown-item" onClick={() => setProfileOpen(false)}>
                <User size={15} /> Profile
              </Link>
              <button className="navbar-dropdown-item danger" onClick={handleLogout}>
                <LogOut size={15} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
