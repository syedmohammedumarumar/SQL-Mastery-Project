import React from 'react';
import { Outlet } from 'react-router-dom';
import { GraduationCap, Award, Building2, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import './AuthLayout.css';

const AuthLayout = () => {
  return (
    <div className="auth-layout">
      {/* Ambient background glow elements */}
      <div className="auth-ambient-glow glow-1" />
      <div className="auth-ambient-glow glow-2" />

      {/* Left panel — Hero Branding */}
      <div className="auth-panel-left">
        <div className="auth-panel-content">
          <div className="auth-brand">
            <div className="auth-brand-logo-badge">
              <GraduationCap size={24} color="#ffffff" />
            </div>
            <div className="auth-brand-info">
              <span className="auth-brand-text">PlacementHub</span>
              <span className="auth-brand-tagline">Campus Recruitment Portal</span>
            </div>
          </div>

          <h2 className="auth-panel-headline">
            Your Career Launchpad <br />
            <span className="auth-panel-highlight">Starts Right Here.</span>
          </h2>

          <p className="auth-panel-subtext">
            Comprehensive platform for students to master technical roadmaps, attempt mock tests, track recruitment drives, and boost placement readiness scores.
          </p>

          <div className="auth-hero-stats-grid">
            <div className="auth-stat-card">
              <div className="auth-stat-icon-wrapper blue">
                <Award size={18} />
              </div>
              <div>
                <div className="auth-stat-number">98.4%</div>
                <div className="auth-stat-label">Placement Rate</div>
              </div>
            </div>

            <div className="auth-stat-card">
              <div className="auth-stat-icon-wrapper amber">
                <Building2 size={18} />
              </div>
              <div>
                <div className="auth-stat-number">120+</div>
                <div className="auth-stat-label">Recruiters</div>
              </div>
            </div>
          </div>

          <div className="auth-panel-features">
            <div className="auth-feature-pill">
              <Sparkles size={14} className="feature-icon" /> AI Readiness Radar
            </div>
            <div className="auth-feature-pill">
              <CheckCircle2 size={14} className="feature-icon" /> ATS Resume Analyzer
            </div>
            <div className="auth-feature-pill">
              <ShieldCheck size={14} className="feature-icon" /> Direct Drive Applications
            </div>
          </div>
        </div>
      </div>

      {/* Right panel — Auth Form */}
      <div className="auth-panel-right">
        <div className="auth-form-wrapper">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
