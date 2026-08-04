import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  BookOpen,
  MessageSquare,
  Calendar,
  TrendingUp,
  MessageCircle,
  FileText,
  Settings,
  Component,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { AdminContext } from '../../context/AdminContext';
import { AuthContext } from '../../context/AuthContext';
import './Sidebar.css';

export const Sidebar = () => {
  const {
    sidebarCollapsed,
    toggleSidebar,
    mobileSidebarOpen,
    closeMobileSidebar
  } = useContext(AdminContext);

  const { user } = useContext(AuthContext);

  const navSections = [
    {
      title: 'Core Platform',
      items: [
        { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
        { path: '/components', label: 'UI Components', icon: <Component size={18} />, badge: 'Design' }
      ]
    },
    {
      title: 'Management',
      items: [
        { path: '/students', label: 'Students', icon: <Users size={18} /> },
        { path: '/companies', label: 'Companies', icon: <Building2 size={18} /> },
        { path: '/learning', label: 'Learning LMS', icon: <BookOpen size={18} /> },
        { path: '/interview', label: 'Interviews', icon: <MessageSquare size={18} /> }
      ]
    },
    {
      title: 'Operations',
      items: [
        { path: '/calendar', label: 'Calendar', icon: <Calendar size={18} /> },
        { path: '/readiness', label: 'Readiness AI', icon: <TrendingUp size={18} /> },
        { path: '/discussion', label: 'Discussions', icon: <MessageCircle size={18} /> }
      ]
    },
    {
      title: 'Analytics & System',
      items: [
        { path: '/reports', label: 'Reports', icon: <FileText size={18} /> },
        { path: '/settings', label: 'Settings', icon: <Settings size={18} /> }
      ]
    }
  ];

  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      <div
        className={`sidebar-mobile-overlay ${mobileSidebarOpen ? 'sidebar-mobile-overlay-show' : ''}`}
        onClick={closeMobileSidebar}
      />

      <aside
        className={`sidebar ${sidebarCollapsed ? 'sidebar-collapsed' : ''} ${mobileSidebarOpen ? 'sidebar-mobile-open' : ''}`}
      >
        {/* Header Branding */}
        <div className="sidebar-header">
          <NavLink to="/dashboard" className="sidebar-brand" onClick={closeMobileSidebar}>
            <div className="sidebar-brand-icon">
              <ShieldCheck size={20} />
            </div>
            {!sidebarCollapsed && <span className="sidebar-brand-text">PlacementHub</span>}
          </NavLink>

          <button
            type="button"
            className="sidebar-collapse-toggle"
            onClick={toggleSidebar}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        {/* Navigation Sections */}
        <nav className="sidebar-nav-container">
          {navSections.map((sec) => (
            <div key={sec.title} className="sidebar-nav-section">
              {!sidebarCollapsed && <span className="sidebar-section-title">{sec.title}</span>}

              {sec.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMobileSidebar}
                  className={({ isActive }) =>
                    `sidebar-nav-link ${isActive ? 'active' : ''}`
                  }
                  title={sidebarCollapsed ? item.label : undefined}
                >
                  <span className="sidebar-nav-icon">{item.icon}</span>
                  {!sidebarCollapsed && (
                    <>
                      <span>{item.label}</span>
                      {item.badge && <span className="sidebar-badge">{item.badge}</span>}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        {/* Footer User Quick Card */}
        <div className="sidebar-footer">
          <NavLink to="/profile" className="sidebar-user-card" onClick={closeMobileSidebar}>
            <div className="sidebar-user-avatar">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
            </div>
            {!sidebarCollapsed && (
              <div className="sidebar-user-info">
                <span className="sidebar-user-name">{user?.name || 'Admin Console'}</span>
                <span className="sidebar-user-role">{user?.role || 'Super Admin'}</span>
              </div>
            )}
          </NavLink>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
