import React, { useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, Building2, Award, TrendingUp, Calendar, Plus,
  FileSpreadsheet, UserPlus, BookOpen, MessageSquare, Briefcase,
  CheckCircle2, ArrowRight, Sparkles, ExternalLink
} from 'lucide-react';
import { AdminContext } from '../../context/AdminContext';
import { StatCard } from './components/StatCard';
import { RecentActivity } from './components/RecentActivity';
import {
  DepartmentPlacementChart,
  PlacementStatusDonutChart,
  MonthlyRecruitmentTrends
} from './components/DashboardCharts';
import './Dashboard.css';

// Mock active / upcoming campus drives
const upcomingDrives = [
  {
    id: 1,
    company: 'Google',
    code: 'GOOG',
    role: 'Software Engineer (SDE-1)',
    ctc: '₹32.0 LPA',
    date: 'Aug 14, 2026',
    status: 'Active',
    badgeCls: 'badge-active',
    appliedCount: 142
  },
  {
    id: 2,
    company: 'Microsoft',
    code: 'MSFT',
    role: 'Product Development Engineer',
    ctc: '₹28.5 LPA',
    date: 'Aug 18, 2026',
    status: 'Upcoming',
    badgeCls: 'badge-upcoming',
    appliedCount: 198
  },
  {
    id: 3,
    company: 'Amazon',
    code: 'AMZN',
    role: 'Systems Analyst & SDE',
    ctc: '₹44.5 LPA',
    date: 'Aug 22, 2026',
    status: 'Upcoming',
    badgeCls: 'badge-upcoming',
    appliedCount: 230
  },
  {
    id: 4,
    company: 'Goldman Sachs',
    code: 'GS',
    role: 'Quant Analyst & Tech Associate',
    ctc: '₹24.0 LPA',
    date: 'Aug 28, 2026',
    status: 'Closing Soon',
    badgeCls: 'badge-closing',
    appliedCount: 94
  }
];

export const Dashboard = () => {
  const { setActivePageTitle } = useContext(AdminContext);

  useEffect(() => {
    setActivePageTitle('Dashboard Overview');
  }, [setActivePageTitle]);

  return (
    <div className="dashboard-container">
      {/* ── 1. Welcome Hero Banner ── */}
      <div className="dashboard-welcome-banner animate-fade-in">
        <div className="welcome-content">
          <h1 className="welcome-title">Welcome back, Admin 👋</h1>
          <p className="welcome-subtitle">
            PlacementHub Management Portal. Track active placement drives, monitor department readiness,
            and manage student recruitment workflows for the Batch of 2026.
          </p>
        </div>
        <div className="welcome-actions">
          <button type="button" className="welcome-btn-white" onClick={() => alert('Add Company Drive modal trigger')}>
            <Plus size={16} /> New Drive
          </button>
          <button type="button" className="welcome-btn-glass" onClick={() => alert('Generating batch report...')}>
            <FileSpreadsheet size={16} /> Export Data
          </button>
        </div>
      </div>

      {/* ── 2. Stat Cards Grid ── */}
      <div className="dashboard-stats-grid">
        <StatCard
          label="Total Registered Students"
          value="1,240"
          icon={<Users size={22} />}
          iconBg="var(--primary-light)"
          iconColor="var(--primary)"
          accentColor="var(--primary)"
          trend="+12.4% vs last batch"
          trendType="up"
        />
        <StatCard
          label="Active Campus Drives"
          value="24"
          icon={<Building2 size={22} />}
          iconBg="rgba(99, 102, 241, 0.15)"
          iconColor="#6366f1"
          accentColor="#6366f1"
          trend="6 ending this week"
          trendType="neutral"
        />
        <StatCard
          label="Highest Package Offered"
          value="₹44.5"
          suffix=" LPA"
          icon={<Award size={22} />}
          iconBg="rgba(245, 158, 11, 0.15)"
          iconColor="#f59e0b"
          accentColor="#f59e0b"
          trend="Amazon SDE Role"
          trendType="up"
        />
        <StatCard
          label="Placement Rate"
          value="78.5"
          suffix="%"
          icon={<TrendingUp size={22} />}
          iconBg="var(--success-bg)"
          iconColor="var(--success)"
          accentColor="var(--success)"
          trend="+5.2% target pace"
          trendType="up"
        />
      </div>

      {/* ── 3. Charts Row ── */}
      <div className="dashboard-grid-2col">
        <DepartmentPlacementChart />
        <PlacementStatusDonutChart />
      </div>

      {/* ── 4. Secondary Row: Upcoming Drives & Monthly Trends ── */}
      <div className="dashboard-grid-2col">
        {/* Upcoming Drives Card */}
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <div className="dashboard-card-title">
              <Briefcase size={18} style={{ color: 'var(--primary)' }} />
              Active & Upcoming Placement Drives
            </div>
            <Link to="/companies" style={{ fontSize: '0.8125rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="dashboard-card-body">
            <div className="drive-list">
              {upcomingDrives.map((drive) => (
                <div key={drive.id} className="drive-item">
                  <div className="drive-company-info">
                    <div className="drive-company-logo">{drive.code}</div>
                    <div>
                      <div className="drive-company-name">{drive.company}</div>
                      <div className="drive-company-role">{drive.role}</div>
                    </div>
                  </div>

                  <div className="drive-meta">
                    <div style={{ textAlign: 'right' }}>
                      <div className="drive-ctc">{drive.ctc}</div>
                      <div className="drive-date">
                        <Calendar size={12} /> {drive.date}
                      </div>
                    </div>
                    <span className={`drive-badge ${drive.badgeCls}`}>{drive.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly Trend Spark chart */}
        <MonthlyRecruitmentTrends />
      </div>

      {/* ── 5. Bottom Row: Recent Activity & Quick Actions ── */}
      <div className="dashboard-grid-equal">
        <RecentActivity />

        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <div className="dashboard-card-title">
              <Sparkles size={18} style={{ color: 'var(--primary)' }} />
              Admin Quick Actions
            </div>
          </div>

          <div className="dashboard-card-body">
            <div className="quick-actions-grid">
              <Link to="/students" className="quick-action-btn">
                <div className="quick-action-icon" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
                  <UserPlus size={18} />
                </div>
                <span>Manage Students</span>
              </Link>

              <Link to="/companies" className="quick-action-btn">
                <div className="quick-action-icon" style={{ backgroundColor: 'rgba(99, 102, 241, 0.15)', color: '#6366f1' }}>
                  <Building2 size={18} />
                </div>
                <span>Company Drives</span>
              </Link>

              <Link to="/learning" className="quick-action-btn">
                <div className="quick-action-icon" style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success)' }}>
                  <BookOpen size={18} />
                </div>
                <span>Learning LMS</span>
              </Link>

              <Link to="/interview" className="quick-action-btn">
                <div className="quick-action-icon" style={{ backgroundColor: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
                  <MessageSquare size={18} />
                </div>
                <span>Interview Logs</span>
              </Link>
            </div>

            {/* Quick Readiness Notice Banner */}
            <div style={{
              marginTop: '1.25rem',
              padding: '1rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px dashed var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontSize: '0.8125rem',
              color: 'var(--text-secondary)'
            }}>
              <CheckCircle2 size={24} style={{ color: 'var(--success)', flexShrink: 0 }} />
              <div>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.15rem' }}>
                  Placement Readiness Sync Active
                </strong>
                940 students passed resume verification and mock technical interviews.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
