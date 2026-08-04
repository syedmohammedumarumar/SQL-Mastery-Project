import React, { useEffect, useState } from 'react';
import WelcomeCard from './components/WelcomeCard/WelcomeCard';
import ReadinessScore from './components/ReadinessScore/ReadinessScore';
import RecentActivity from './components/RecentActivity/RecentActivity';
import Notifications from './components/Notifications/Notifications';
import QuickActions from './components/QuickActions/QuickActions';
import ProgressChart from './components/ProgressChart/ProgressChart';
import dashboardService from '../../services/dashboardService';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await dashboardService.getStats();
        setStats(data);
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-layout-grid">
          {/* Welcome Card Skeleton */}
          <div className="dashboard-item welcome-section skeleton-card" style={{ gap: '0.8rem' }}>
            <div className="skeleton-box skeleton-title" style={{ width: '30%' }}></div>
            <div className="skeleton-box" style={{ height: '32px', width: '70%', borderRadius: '6px' }}></div>
            <div className="skeleton-box skeleton-text" style={{ width: '85%' }}></div>
            <div className="skeleton-box skeleton-text" style={{ width: '50%' }}></div>
            <div className="skeleton-box" style={{ height: '36px', width: '130px', borderRadius: '8px', marginTop: '0.5rem' }}></div>
          </div>
          
          {/* Readiness Score Skeleton */}
          <div className="dashboard-item readiness-section skeleton-card" style={{ gap: '0.8rem' }}>
            <div className="skeleton-box skeleton-title" style={{ width: '60%' }}></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="skeleton-box" style={{ width: '70px', height: '70px', borderRadius: '50%' }}></div>
              <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <div className="skeleton-box skeleton-text" style={{ width: '60%' }}></div>
                <div className="skeleton-box skeleton-text" style={{ width: '40%' }}></div>
              </div>
            </div>
            <div className="skeleton-box skeleton-text" style={{ marginTop: '0.5rem' }}></div>
            <div className="skeleton-box skeleton-text"></div>
            <div className="skeleton-box skeleton-text"></div>
          </div>

          {/* Quick Actions Skeleton */}
          <div className="dashboard-item actions-section skeleton-card" style={{ gap: '0.8rem' }}>
            <div className="skeleton-box skeleton-title" style={{ width: '20%' }}></div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="skeleton-box" style={{ height: '64px', borderRadius: '8px' }}></div>
              ))}
            </div>
          </div>

          {/* Progress Chart Skeleton */}
          <div className="dashboard-item chart-section skeleton-card" style={{ gap: '0.8rem' }}>
            <div className="skeleton-box skeleton-title" style={{ width: '50%' }}></div>
            <div className="skeleton-box" style={{ flexGrow: 1, minHeight: '120px' }}></div>
          </div>

          {/* Recent Activity Skeleton */}
          <div className="dashboard-item activity-section skeleton-card" style={{ gap: '0.8rem' }}>
            <div className="skeleton-box skeleton-title" style={{ width: '40%' }}></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
              {[1, 2, 3].map((i) => (
                <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div className="skeleton-box" style={{ width: '28px', height: '28px', borderRadius: '50%' }}></div>
                  <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <div className="skeleton-box skeleton-text" style={{ width: '40%' }}></div>
                    <div className="skeleton-box skeleton-text" style={{ width: '80%' }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications Skeleton */}
          <div className="dashboard-item notifications-section skeleton-card" style={{ gap: '0.8rem' }}>
            <div className="skeleton-box skeleton-title" style={{ width: '50%' }}></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
              {[1, 2, 3].map((i) => (
                <div key={i} className="skeleton-box" style={{ height: '54px', borderRadius: '8px' }}></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-layout-grid">
        {/* Welcome Banner */}
        <section className="dashboard-item welcome-section">
          <WelcomeCard />
        </section>

        {/* Readiness Score Card */}
        <section className="dashboard-item readiness-section">
          <ReadinessScore score={stats?.readinessScore} checklist={stats?.readinessChecklist} />
        </section>

        {/* Quick Actions Grid */}
        <section className="dashboard-item actions-section">
          <QuickActions />
        </section>

        {/* Progress Line Graph */}
        <section className="dashboard-item chart-section">
          <ProgressChart trendData={stats?.progressTrend} />
        </section>

        {/* Recent Activity Timeline */}
        <section className="dashboard-item activity-section">
          <RecentActivity activities={stats?.recentActivity} />
        </section>

        {/* Critical Alerts & Notifications */}
        <section className="dashboard-item notifications-section">
          <Notifications initialAlerts={stats?.notifications} />
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
