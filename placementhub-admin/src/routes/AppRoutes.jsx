import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoutes from './PrivateRoutes';
import PublicRoutes from './PublicRoutes';
import AdminLayout from '../layouts/AdminLayout/AdminLayout';
import AuthLayout from '../layouts/AuthLayout/AuthLayout';

// Module Auth Pages
import Login from '../modules/authentication/pages/Login/Login';
import ForgotPassword from '../modules/authentication/pages/ForgotPassword/ForgotPassword';
import AdminProfile from '../modules/authentication/pages/AdminProfile/AdminProfile';

// Module Feature Pages
import Dashboard from '../modules/dashboard/Dashboard';
import StudentList from '../modules/students/pages/StudentList/StudentList';
import CompanyList from '../modules/companies/pages/CompanyList/CompanyList';
import Roadmaps from '../modules/learning/pages/Roadmaps/Roadmaps';
import ExperienceList from '../modules/interview/pages/ExperienceList/ExperienceList';
import Calendar from '../modules/calendar/pages/Calendar/Calendar';
import ReadinessRules from '../modules/readiness/pages/ReadinessRules/ReadinessRules';
import DiscussionList from '../modules/discussion/pages/DiscussionList/DiscussionList';
import StudentReports from '../modules/reports/pages/StudentReports/StudentReports';
import GeneralSettings from '../modules/settings/pages/GeneralSettings/GeneralSettings';

import ComponentShowcase from '../modules/components-showcase/ComponentShowcase';

import { AlertCircle, ArrowLeft } from 'lucide-react';
import { Button } from '../components';

const NotFoundPage = () => (
  <div style={{
    minHeight: '60vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '2rem',
    gap: '1.25rem'
  }}>
    <div style={{
      width: '5rem',
      height: '5rem',
      borderRadius: '50%',
      backgroundColor: 'var(--danger-bg)',
      color: 'var(--danger)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid var(--danger-border)'
    }}>
      <AlertCircle size={40} />
    </div>

    <div>
      <h1 style={{ fontSize: '3.5rem', fontWeight: 900, color: 'var(--text-primary)', lineHeight: 1 }}>404</h1>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.5rem' }}>
        Admin Page Not Found
      </h3>
      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', maxWidth: '400px', marginTop: '0.25rem' }}>
        The requested admin route does not exist or you do not have permission to view it.
      </p>
    </div>

    <Button as="a" href="/dashboard" variant="primary" leftIcon={<ArrowLeft size={16} />}>
      Return to Admin Dashboard
    </Button>
  </div>
);

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Guest Routes - Login, ForgotPassword */}
      <Route element={<PublicRoutes />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>
      </Route>

      {/* Private Guarded Routes - Admin Console */}
      <Route element={<PrivateRoutes />}>
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/components" element={<ComponentShowcase />} />
          <Route path="/profile" element={<AdminProfile />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/companies" element={<CompanyList />} />
          <Route path="/learning" element={<Roadmaps />} />
          <Route path="/interview" element={<ExperienceList />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/readiness" element={<ReadinessRules />} />
          <Route path="/discussion" element={<DiscussionList />} />
          <Route path="/reports" element={<StudentReports />} />
          <Route path="/settings" element={<GeneralSettings />} />
        </Route>
      </Route>

      {/* Wildcard Fallbacks */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
