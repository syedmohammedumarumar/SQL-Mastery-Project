import React from 'react';
import { BarChart3, PieChart, TrendingUp } from 'lucide-react';
import './DashboardCharts.css';

// ── 1. Department Placement Rate (Horizontal Bar Chart) ──────────────────────────
export const DepartmentPlacementChart = () => {
  const data = [
    { dept: 'Computer Science (CSE)', count: 320, total: 350, color: 'var(--primary)' },
    { dept: 'Information Tech (IT)', count: 210, total: 240, color: 'var(--secondary)' },
    { dept: 'Electronics (ECE)', count: 180, total: 220, color: '#3b82f6' },
    { dept: 'Electrical (EEE)', count: 95, total: 140, color: '#eab308' },
    { dept: 'Mechanical (MECH)', count: 82, total: 150, color: '#f97316' },
    { dept: 'Civil Eng (CIVIL)', count: 60, total: 120, color: '#ef4444' },
  ];

  return (
    <div className="chart-card">
      <div className="chart-card-header">
        <div>
          <div className="chart-card-title">
            <BarChart3 size={18} style={{ color: 'var(--primary)' }} />
            Department Placement Rate
          </div>
          <div className="chart-card-subtitle">Placed students vs total registered students per department</div>
        </div>
      </div>
      <div className="chart-card-body">
        <div className="bar-chart-wrapper">
          {data.map((item, idx) => {
            const percentage = Math.round((item.count / item.total) * 100);
            return (
              <div key={idx} className="bar-chart-row">
                <span className="bar-chart-label" style={{ minWidth: '150px', textAlign: 'left' }}>
                  {item.dept}
                </span>
                <div className="bar-chart-track">
                  <div
                    className="bar-chart-fill"
                    style={{ width: `${percentage}%`, backgroundColor: item.color }}
                  />
                </div>
                <span className="bar-chart-value">
                  {percentage}% <span style={{ fontSize: '0.75rem', fontWeight: 400, color: 'var(--text-muted)' }}>({item.count}/{item.total})</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ── 2. Placement Status Distribution (Donut Chart) ─────────────────────────────
export const PlacementStatusDonutChart = () => {
  const statusData = [
    { label: 'Placed (On Campus)', value: 680, color: '#10b981', percentage: '54.8%' },
    { label: 'Placed (Off Campus)', value: 145, color: '#06b6d4', percentage: '11.7%' },
    { label: 'In Selection Process', value: 260, color: '#6366f1', percentage: '21.0%' },
    { label: 'Unplaced / Seeking', value: 155, color: '#f59e0b', percentage: '12.5%' },
  ];

  const totalStudents = statusData.reduce((acc, d) => acc + d.value, 0);

  return (
    <div className="chart-card">
      <div className="chart-card-header">
        <div>
          <div className="chart-card-title">
            <PieChart size={18} style={{ color: 'var(--secondary)' }} />
            Placement Status Breakdown
          </div>
          <div className="chart-card-subtitle">Overall status distribution for Batch of 2026</div>
        </div>
      </div>
      <div className="chart-card-body">
        <div className="donut-chart-wrapper">
          <div className="donut-chart-svg-container">
            <svg viewBox="0 0 36 36" className="donut-chart-svg" style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--bg-tertiary)" strokeWidth="3.8" />
              {/* Placed On Campus 54.8% */}
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10b981" strokeWidth="3.8" strokeDasharray="54.8 45.2" strokeDashoffset="0" />
              {/* Placed Off Campus 11.7% */}
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#06b6d4" strokeWidth="3.8" strokeDasharray="11.7 88.3" strokeDashoffset="-54.8" />
              {/* In Selection Process 21.0% */}
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#6366f1" strokeWidth="3.8" strokeDasharray="21.0 79.0" strokeDashoffset="-66.5" />
              {/* Unplaced 12.5% */}
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f59e0b" strokeWidth="3.8" strokeDasharray="12.5 87.5" strokeDashoffset="-87.5" />
            </svg>
            <div className="donut-center-text">
              <div className="donut-center-value">{totalStudents}</div>
              <div className="donut-center-label">Students</div>
            </div>
          </div>

          <div className="donut-legend" style={{ flex: 1 }}>
            {statusData.map((item, idx) => (
              <div key={idx} className="donut-legend-item">
                <div className="donut-legend-dot" style={{ backgroundColor: item.color }} />
                <span className="donut-legend-label">{item.label}</span>
                <span className="donut-legend-value">{item.value} ({item.percentage})</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ── 3. Monthly Recruitment Trends (Spark & Bars) ───────────────────────────────
export const MonthlyRecruitmentTrends = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
  const offersData = [35, 52, 78, 120, 95, 140, 185, 210];

  const maxVal = Math.max(...offersData);

  return (
    <div className="chart-card">
      <div className="chart-card-header">
        <div>
          <div className="chart-card-title">
            <TrendingUp size={18} style={{ color: 'var(--success)' }} />
            Monthly Offer Issuance
          </div>
          <div className="chart-card-subtitle">Offers extended by month (Cumulative)</div>
        </div>
      </div>
      <div className="chart-card-body">
        <div className="spark-line-wrapper">
          <div className="spark-row">
            <div className="spark-label-group">
              <div className="spark-metric-label">Total Offers</div>
              <div className="spark-metric-value">915</div>
            </div>
            <div className="spark-bars">
              {offersData.map((val, idx) => {
                const heightPct = Math.round((val / maxVal) * 100);
                return (
                  <div
                    key={idx}
                    className="spark-bar-item"
                    title={`${months[idx]}: ${val} offers`}
                    style={{
                      height: `${heightPct}%`,
                      backgroundColor: idx === offersData.length - 1 ? 'var(--primary)' : 'var(--primary-light)',
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
