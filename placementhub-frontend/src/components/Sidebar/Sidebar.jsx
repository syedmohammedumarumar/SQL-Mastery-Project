import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Building2, Map, Users, Calendar,
  Target, FileText, MessageSquare, User, X
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
  { label: 'Companies', path: '/companies', icon: <Building2 size={20} /> },
  { label: 'Roadmaps', path: '/roadmaps/beginner', icon: <Map size={20} /> },
  { label: 'Experiences', path: '/experiences', icon: <Users size={20} /> },
  { label: 'Calendar', path: '/calendar', icon: <Calendar size={20} /> },
  { label: 'Readiness', path: '/readiness', icon: <Target size={20} /> },
  { label: 'Resume Analysis', path: '/resume-analysis', icon: <FileText size={20} /> },
  { label: 'Discussions', path: '/discussions', icon: <MessageSquare size={20} /> },
  { label: 'Profile', path: '/profile', icon: <User size={20} /> },
];

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  return (
    <>
      {/* Backdrop */}
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/dashboard" className="sidebar-brand" onClick={onClose}>
            <span>🎓</span>
            <span>PlacementHub</span>
          </Link>
          <button className="sidebar-close-btn" onClick={onClose} aria-label="Close sidebar">
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const isActive = item.path.startsWith('/roadmaps')
              ? location.pathname.startsWith('/roadmaps')
              : location.pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
              >
                <span className="sidebar-nav-icon">{item.icon}</span>
                <span className="sidebar-nav-label">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
