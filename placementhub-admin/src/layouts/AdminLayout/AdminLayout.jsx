import React, { useContext } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { AdminContext } from '../../context/AdminContext';
import './AdminLayout.css';

export const AdminLayout = () => {
  const { sidebarCollapsed } = useContext(AdminContext);

  return (
    <div className={`admin-layout-root ${sidebarCollapsed ? 'layout-sidebar-collapsed' : ''}`}>
      <Sidebar />

      <div className="admin-main-wrapper">
        <Navbar />

        <main className="admin-content-body animate-fade-in">
          <Outlet />
        </main>

        <footer className="admin-footer-bar">
          <div>
            <span>&copy; {new Date().getFullYear()} PlacementHub Management System. All rights reserved.</span>
          </div>

          <div className="admin-footer-links">
            <a href="#privacy" className="admin-footer-link" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="admin-footer-link" onClick={(e) => e.preventDefault()}>Terms of Service</a>
            <span>•</span>
            <span style={{ fontWeight: 600, color: 'var(--primary)' }}>v1.0.0 MVP</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;
