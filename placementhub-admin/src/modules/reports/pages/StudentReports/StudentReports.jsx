import React, { useState, useEffect, useContext, useMemo } from 'react';
import {
  FileSpreadsheet, BarChart3, PieChart, TrendingUp, Award, Building2,
  DollarSign, Download, Filter
} from 'lucide-react';
import { AdminContext } from '../../../../context/AdminContext';
import { useNotification } from '../../../../context/NotificationContext';
import { Button, Table, Input } from '../../../../components';
import {
  getDepartmentPlacementReport,
  getCompanyHiringReport,
  getSalaryPackageDistribution
} from '../../../../services/reportsService';
import './StudentReports.css';

export const StudentReports = () => {
  const { setActivePageTitle } = useContext(AdminContext);
  const { addNotification } = useNotification();

  const [activeTab, setActiveTab] = useState('dept'); // 'dept' | 'company' | 'salary' | 'timeline'
  const [searchTerm, setSearchTerm] = useState('');

  const deptData = useMemo(() => getDepartmentPlacementReport(), []);
  const companyData = useMemo(() => getCompanyHiringReport(), []);
  const salaryData = useMemo(() => getSalaryPackageDistribution(), []);

  useEffect(() => {
    setActivePageTitle('Placement Reports & Analytics');
  }, [setActivePageTitle]);

  // Filtered Dept Data
  const filteredDeptData = useMemo(() => {
    if (!searchTerm.trim()) return deptData;
    const q = searchTerm.toLowerCase();
    return deptData.filter((d) => d.dept.toLowerCase().includes(q));
  }, [deptData, searchTerm]);

  // Filtered Company Data
  const filteredCompanyData = useMemo(() => {
    if (!searchTerm.trim()) return companyData;
    const q = searchTerm.toLowerCase();
    return companyData.filter(
      (c) => c.company.toLowerCase().includes(q) || c.industry.toLowerCase().includes(q)
    );
  }, [companyData, searchTerm]);

  // Export CSV Handler
  const handleExportCSV = (reportType) => {
    let headers = '';
    let rows = '';
    let filename = '';

    if (reportType === 'dept') {
      headers = 'Department,TotalStudents,PlacedStudents,PlacementRate,AverageCTC,MaxCTC\n';
      rows = deptData
        .map((d) => `"${d.dept}","${d.total}","${d.placed}","${d.rate}","${d.avgCtc}","${d.maxCtc}"`)
        .join('\n');
      filename = `department_placement_report_${Date.now()}.csv`;
    } else if (reportType === 'company') {
      headers = 'Company,Industry,OffersExtended,HighestCTC,AverageCTC\n';
      rows = companyData
        .map((c) => `"${c.company}","${c.industry}","${c.offers}","${c.highestCtc}","${c.avgCtc}"`)
        .join('\n');
      filename = `company_hiring_report_${Date.now()}.csv`;
    } else {
      headers = 'SalaryTier,StudentCount,Percentage\n';
      rows = salaryData.map((s) => `"${s.tier}","${s.count}","${s.percentage}%"`).join('\n');
      filename = `salary_distribution_report_${Date.now()}.csv`;
    }

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addNotification(`Exported ${filename} successfully`, 'info');
  };

  // Department Table Columns
  const deptColumns = [
    { key: 'dept', title: 'Department / Branch' },
    { key: 'total', title: 'Total Registered' },
    {
      key: 'placed',
      title: 'Placed Count',
      render: (row) => <strong style={{ color: 'var(--primary)' }}>{row.placed} Students</strong>
    },
    {
      key: 'rate',
      title: 'Placement Rate (%)',
      render: (row) => <span className="drive-badge badge-active">{row.rate}</span>
    },
    {
      key: 'avgCtc',
      title: 'Average CTC',
      render: (row) => <span style={{ fontWeight: 700, color: 'var(--success)' }}>{row.avgCtc}</span>
    },
    {
      key: 'maxCtc',
      title: 'Peak Package',
      render: (row) => <strong style={{ color: 'var(--success)' }}>{row.maxCtc}</strong>
    }
  ];

  // Company Table Columns
  const companyColumns = [
    { key: 'company', title: 'Company Name' },
    { key: 'industry', title: 'Industry Domain' },
    {
      key: 'offers',
      title: 'Offers Extended',
      render: (row) => <strong style={{ color: 'var(--primary)' }}>{row.offers} Offers</strong>
    },
    {
      key: 'highestCtc',
      title: 'Highest CTC Offered',
      render: (row) => <span style={{ fontWeight: 800, color: 'var(--success)' }}>{row.highestCtc}</span>
    },
    { key: 'avgCtc', title: 'Average Package' }
  ];

  return (
    <div className="reports-page">
      {/* Header */}
      <div className="reports-header">
        <div className="reports-header-title">
          <h2>Reports & Placement Analytics</h2>
          <p>Generate, filter, and export comprehensive placement statistics, package distributions, and company hiring metrics.</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="secondary" leftIcon={<FileSpreadsheet size={16} />} onClick={() => handleExportCSV(activeTab)}>
            Export Report CSV
          </Button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="reports-kpi-grid">
        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success)' }}>
            <TrendingUp size={20} />
          </div>
          <div>
            <div className="summary-chip-val">78.5%</div>
            <div className="summary-chip-lbl">Overall Batch Placement Rate</div>
          </div>
        </div>

        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
            <Award size={20} />
          </div>
          <div>
            <div className="summary-chip-val">₹44.5 LPA</div>
            <div className="summary-chip-lbl">Peak Salary Package</div>
          </div>
        </div>

        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
            <DollarSign size={20} />
          </div>
          <div>
            <div className="summary-chip-val">₹11.4 LPA</div>
            <div className="summary-chip-lbl">Average Salary CTC</div>
          </div>
        </div>

        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'rgba(99, 102, 241, 0.15)', color: '#6366f1' }}>
            <Building2 size={20} />
          </div>
          <div>
            <div className="summary-chip-val">915</div>
            <div className="summary-chip-lbl">Total Offers Issued</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="lms-tabs-bar">
        <button
          type="button"
          className={`lms-tab-btn ${activeTab === 'dept' ? 'active' : ''}`}
          onClick={() => setActiveTab('dept')}
        >
          <BarChart3 size={16} /> Department Placement Breakdown ({deptData.length})
        </button>

        <button
          type="button"
          className={`lms-tab-btn ${activeTab === 'company' ? 'active' : ''}`}
          onClick={() => setActiveTab('company')}
        >
          <Building2 size={16} /> Company Recruitment Report ({companyData.length})
        </button>

        <button
          type="button"
          className={`lms-tab-btn ${activeTab === 'salary' ? 'active' : ''}`}
          onClick={() => setActiveTab('salary')}
        >
          <PieChart size={16} /> Salary Package Distribution (CTC Tiers)
        </button>
      </div>

      {/* Search Bar */}
      {(activeTab === 'dept' || activeTab === 'company') && (
        <div style={{ maxWidth: '400px' }}>
          <Input
            placeholder="Search reports by department or company name..."
            leftIcon={<Filter size={16} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            clearable
            onClear={() => setSearchTerm('')}
          />
        </div>
      )}

      {/* Tab 1: Department Placement Report */}
      {activeTab === 'dept' && (
        <div className="report-table-card">
          <div className="report-table-title">
            <span>Department-wise Placement Performance Metrics</span>
            <Button variant="ghost" size="sm" leftIcon={<Download size={14} />} onClick={() => handleExportCSV('dept')}>
              Download Department Report
            </Button>
          </div>
          {filteredDeptData.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No department records found.</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                    {deptColumns.map(col => (
                      <th key={col.key} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                        {col.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredDeptData.map((row, idx) => (
                    <tr key={row.dept || idx} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = ''}>
                      {deptColumns.map(col => (
                        <td key={col.key} style={{ padding: '0.875rem 1rem', fontSize: '0.875rem', color: 'var(--text-primary)', verticalAlign: 'middle' }}>
                          {col.render ? col.render(row) : row[col.key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Company Hiring Report */}
      {activeTab === 'company' && (
        <div className="report-table-card">
          <div className="report-table-title">
            <span>Partner Company Hiring & Offer Statistics</span>
            <Button variant="ghost" size="sm" leftIcon={<Download size={14} />} onClick={() => handleExportCSV('company')}>
              Download Company Report
            </Button>
          </div>
          {filteredCompanyData.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No company recruitment records found.</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                    {companyColumns.map(col => (
                      <th key={col.key} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                        {col.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredCompanyData.map((row, idx) => (
                    <tr key={row.company || idx} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = ''}>
                      {companyColumns.map(col => (
                        <td key={col.key} style={{ padding: '0.875rem 1rem', fontSize: '0.875rem', color: 'var(--text-primary)', verticalAlign: 'middle' }}>
                          {col.render ? col.render(row) : row[col.key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Salary Package Distribution */}
      {activeTab === 'salary' && (
        <div className="reports-charts-grid">
          <div className="chart-card">
            <div className="chart-card-header">
              <div>
                <div className="chart-card-title">
                  <BarChart3 size={18} style={{ color: 'var(--primary)' }} />
                  Salary Package Breakdown (CTC Tiers)
                </div>
                <div className="chart-card-subtitle">Distribution of placed students across CTC salary bands</div>
              </div>
            </div>
            <div className="chart-card-body">
              <div className="bar-chart-wrapper">
                {salaryData.map((item, idx) => (
                  <div key={idx} className="bar-chart-row">
                    <span className="bar-chart-label" style={{ minWidth: '180px', textAlign: 'left' }}>
                      {item.tier}
                    </span>
                    <div className="bar-chart-track">
                      <div className="bar-chart-fill" style={{ width: `${item.percentage * 2}%`, backgroundColor: item.color }} />
                    </div>
                    <span className="bar-chart-value">
                      {item.count} students ({item.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="chart-card">
            <div className="chart-card-header">
              <div>
                <div className="chart-card-title">
                  <PieChart size={18} style={{ color: 'var(--secondary)' }} />
                  Recruitment Quality Summary
                </div>
                <div className="chart-card-subtitle">Key highlights for the Batch of 2026</div>
              </div>
            </div>
            <div className="chart-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', uppercase: true, display: 'block' }}>Peak Tier Offer</span>
                  <strong style={{ fontSize: '1.25rem', color: 'var(--success)' }}>Amazon — ₹44.5 LPA</strong>
                </div>
                <Award size={24} style={{ color: '#f59e0b' }} />
              </div>

              <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', uppercase: true, display: 'block' }}>Highest Placement Rate</span>
                  <strong style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>CSE Dept — 91.4%</strong>
                </div>
                <TrendingUp size={24} style={{ color: 'var(--primary)' }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentReports;
