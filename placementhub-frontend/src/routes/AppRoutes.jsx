import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoutes from './PrivateRoutes';
import PublicRoutes from './PublicRoutes';
import MainLayout from '../layouts/MainLayout/MainLayout';
import AuthLayout from '../layouts/AuthLayout/AuthLayout';
import ErrorBoundary from '../components/ErrorBoundary';
import LoadingSpinner from '../pages/Discussions/LoadingSpinner';
import NotFoundPage from '../pages/Error/NotFoundPage';

// Phase 2 — Real Auth Pages
import LoginPage from '../pages/Auth/Login/LoginPage';
import RegisterPage from '../pages/Auth/Register/RegisterPage';
import ForgotPasswordPage from '../pages/Auth/ForgotPassword/ForgotPasswordPage';
import ResetPasswordPage from '../pages/Auth/ResetPassword/ResetPasswordPage';
import ProfileSetupPage from '../pages/ProfileSetup/ProfileSetupPage';

// Phase 3 — Real Dashboard & Company Pages
import Dashboard from '../modules/dashboard/Dashboard';
import CompanyList from '../modules/company/pages/CompanyList/CompanyList';
import CompanyDetails from '../modules/company/pages/CompanyDetails/CompanyDetails';

import StudentProfile from '../pages/StudentProfile/StudentProfile';
import ExperiencesPage from '../pages/Experiences/ExperiencesPage';
import CalendarPage from '../pages/Calendar/CalendarPage';
import ResumeAnalysisPage from '../pages/ResumeAnalysis/ResumeAnalysisPage';
import ReadinessScorePage from '../pages/ReadinessScore/ReadinessScorePage';
import SuggestionsPage from '../pages/Suggestions/SuggestionsPage';
const AskQuestionPage = lazy(() => import('../pages/Discussions/AskQuestionPage'));
const MyQuestionsPage = lazy(() => import('../pages/Discussions/MyQuestionsPage'));
const QuestionDetailsPage = lazy(() => import('../pages/Discussions/QuestionDetailsPage'));
const DiscussionsPage = lazy(() => import('../pages/Discussions/DiscussionsPage'));
const RoadmapsPage = lazy(() => import('../pages/Roadmaps/RoadmapsPage'));

const AppRoutes = () => {
  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingSpinner />}>
    <Routes>
      {/* Public Routes — wrapped in AuthLayout */}
      <Route element={<PublicRoutes />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>
      </Route>

      {/* Private Routes — wrapped in MainLayout */}
      <Route element={<PrivateRoutes />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile-setup" element={<ProfileSetupPage />} />
          <Route path="/profile" element={<StudentProfile />} />
          <Route path="/companies" element={<CompanyList />} />
          <Route path="/companies/:id" element={<CompanyDetails />} />
          <Route path="/roadmaps/beginner" element={<RoadmapsPage />} />
          <Route path="/roadmaps/company" element={<RoadmapsPage />} />
          <Route path="/roadmaps/resources" element={<RoadmapsPage />} />
          <Route path="/roadmaps/progress" element={<RoadmapsPage />} />
          <Route path="/roadmaps/mocktests" element={<RoadmapsPage />} />
          <Route path="/roadmaps" element={<RoadmapsPage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/readiness" element={<ReadinessScorePage />} />
          <Route path="/resume-analysis" element={<ResumeAnalysisPage />} />
          <Route path="/discussions" element={<DiscussionsPage />} />
          <Route path="/ask-question" element={<AskQuestionPage />} />
          <Route path="/questions" element={<MyQuestionsPage />} />
          <Route path="/questions/:id" element={<QuestionDetailsPage />} />
          <Route path="/suggestions" element={<SuggestionsPage />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
      </Suspense>
    </ErrorBoundary>
  );
};

export default AppRoutes;
