import React, { useState, useEffect, useContext, useMemo } from 'react';
import {
  Building2, Plus, Eye, Edit3, Trash2, Calendar, Award,
  DollarSign, CheckCircle2, FileSpreadsheet, Users, MapPin, Globe
} from 'lucide-react';
import { AdminContext } from '../../../../context/AdminContext';
import { useNotification } from '../../../../context/NotificationContext';
import { Button, Pagination, Modal } from '../../../../components';
import { CompanyFilter } from '../../components/CompanyFilter/CompanyFilter';
import { CompanyFormModal } from '../../components/CompanyFormModal';
import { CompanyDetailsModal } from '../../components/CompanyDetailsModal';
import {
  getCompanies,
  addCompany,
  updateCompany,
  deleteCompany,
  toggleCompanyDriveStatus
} from '../../../../services/companyService';
import './CompanyList.css';

export const CompanyList = () => {
  const { setActivePageTitle } = useContext(AdminContext);
  const { addNotification } = useNotification();

  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [industry, setIndustry] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [minCtc, setMinCtc] = useState('0');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modals state
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [detailCompany, setDetailCompany] = useState(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [companyToDelete, setCompanyToDelete] = useState(null);

  useEffect(() => {
    setActivePageTitle('Company Management & Drives');
    fetchCompanies();
  }, [setActivePageTitle]);

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const data = await getCompanies();
      setCompanies(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching companies:', error);
      setCompanies([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter logic
  const filteredCompanies = useMemo(() => {
    if (!Array.isArray(companies)) return [];
    return companies.filter((item) => {
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesName = item.name?.toLowerCase().includes(query);
        const matchesRole = item.role?.toLowerCase().includes(query);
        const matchesCode = item.code?.toLowerCase().includes(query);
        const matchesSkill = item.requiredSkills?.some((s) => s.toLowerCase().includes(query));
        if (!matchesName && !matchesRole && !matchesCode && !matchesSkill) return false;
      }

      if (industry !== 'ALL' && item.industry !== industry) return false;
      if (status !== 'ALL' && item.status !== status) return false;
      if (parseFloat(minCtc) > 0 && parseFloat(item.ctc || 0) < parseFloat(minCtc)) return false;

      return true;
    });
  }, [companies, searchTerm, industry, status, minCtc]);

  // Paginated companies
  const paginatedCompanies = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredCompanies.slice(start, start + pageSize);
  }, [filteredCompanies, currentPage, pageSize]);

  // Stats summary
  const stats = useMemo(() => {
    const total = companies.length;
    const active = companies.filter((c) => c.status === 'Active Drive').length;
    const upcoming = companies.filter((c) => c.status === 'Upcoming').length;
    const highestCtc = Math.max(...companies.map((c) => c.ctc || 0), 0);
    return { total, active, upcoming, highestCtc };
  }, [companies]);

  // Handlers
  const handleResetFilters = () => {
    setSearchTerm('');
    setIndustry('ALL');
    setStatus('ALL');
    setMinCtc('0');
    setCurrentPage(1);
  };

  const handleOpenAdd = () => {
    setSelectedCompany(null);
    setIsAddEditOpen(true);
  };

  const handleOpenEdit = (company) => {
    setSelectedCompany(company);
    setIsAddEditOpen(true);
  };

  const handleOpenDetails = (company) => {
    setDetailCompany(company);
    setIsDetailsOpen(true);
  };

  const handleOpenDelete = (company) => {
    setCompanyToDelete(company);
    setIsDeleteOpen(true);
  };

  const handleSaveCompany = (formData) => {
    if (selectedCompany) {
      updateCompany(selectedCompany.id, formData);
      addNotification(`Updated recruitment drive for ${formData.name}`, 'success');
    } else {
      addCompany(formData);
      addNotification(`Published new recruitment drive for ${formData.name}`, 'success');
    }
    fetchCompanies();
  };

  const handleConfirmDelete = () => {
    if (!companyToDelete) return;
    deleteCompany(companyToDelete.id);
    addNotification(`Deleted drive for ${companyToDelete.name}`, 'info');
    setIsDeleteOpen(false);
    setCompanyToDelete(null);
    fetchCompanies();
  };

  const handleToggleStatus = (id, newStatus) => {
    toggleCompanyDriveStatus(id, newStatus);
    addNotification(`Drive status updated to "${newStatus}"`, 'success');
    fetchCompanies();
    if (detailCompany && detailCompany.id === id) {
      setDetailCompany((prev) => ({ ...prev, status: newStatus }));
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    if (filteredCompanies.length === 0) {
      addNotification('No company records to export.', 'warning');
      return;
    }
    const headers = 'ID,Company,Role,Industry,CTC_LPA,Location,Status,DriveDate,Applicants\n';
    const rows = filteredCompanies
      .map(
        (c) =>
          `"${c.id}","${c.name}","${c.role}","${c.industry}","${c.ctc}","${c.location}","${c.status}","${c.driveDate || ''}","${c.appliedCount || 0}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `companies_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addNotification(`Exported ${filteredCompanies.length} company drives to CSV`, 'info');
  };

  // Table Columns
  const columns = [
    {
      key: 'name',
      title: 'Company & Role',
      render: (row) => (
        <div className="company-name-cell">
          <div className="company-logo-badge">
            {row.code || row.name.slice(0, 4).toUpperCase()}
          </div>
          <div>
            <div className="company-name-text">{row.name}</div>
            <div className="company-role-text">{row.role}</div>
          </div>
        </div>
      )
    },
    {
      key: 'industry',
      title: 'Industry & Location',
      render: (row) => (
        <div>
          <strong style={{ color: 'var(--text-primary)', fontSize: '0.8125rem' }}>{row.industry}</strong>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            <MapPin size={11} /> {row.location}
          </div>
        </div>
      )
    },
    {
      key: 'ctc',
      title: 'Package (CTC)',
      render: (row) => (
        <div>
          <span style={{ fontWeight: 800, color: 'var(--success)', fontSize: '0.9375rem' }}>
            {row.ctcDisplay || `₹${row.ctc} LPA`}
          </span>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Cutoff: {row.eligibilityCgpa || 7.0}+ CGPA
          </div>
        </div>
      )
    },
    {
      key: 'status',
      title: 'Drive Status',
      render: (row) => {
        const cls =
          row.status === 'Active Drive' ? 'badge-active' :
          row.status === 'Upcoming' ? 'badge-upcoming' : 'badge-closing';
        return (
          <div>
            <span className={`drive-badge ${cls}`}>{row.status}</span>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Drive: {row.driveDate || 'TBA'}
            </div>
          </div>
        );
      }
    },
    {
      key: 'applicants',
      title: 'Applicants',
      render: (row) => (
        <div style={{ fontWeight: 700, color: 'var(--primary)' }}>
          {row.appliedCount || 0} Students
        </div>
      )
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (row) => (
        <div className="action-btn-group">
          <button
            type="button"
            className="action-btn-icon"
            title="View Details"
            onClick={() => handleOpenDetails(row)}
          >
            <Eye size={15} />
          </button>
          <button
            type="button"
            className="action-btn-icon"
            title="Edit Drive"
            onClick={() => handleOpenEdit(row)}
          >
            <Edit3 size={15} />
          </button>
          <button
            type="button"
            className="action-btn-icon danger"
            title="Delete Drive"
            onClick={() => handleOpenDelete(row)}
          >
            <Trash2 size={15} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="company-list-page">
      {/* Header */}
      <div className="company-list-header">
        <div className="company-list-header-title">
          <h2>Company & Drive Management</h2>
          <p>Configure partner company profiles, job descriptions, packages, and eligibility requirements.</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="secondary" leftIcon={<FileSpreadsheet size={16} />} onClick={handleExportCSV}>
            Export CSV
          </Button>
          <Button variant="primary" leftIcon={<Plus size={16} />} onClick={handleOpenAdd}>
            Add Company Drive
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="company-summary-cards">
        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
            <Building2 size={20} />
          </div>
          <div>
            <div className="summary-chip-val">{stats.total}</div>
            <div className="summary-chip-lbl">Partner Companies</div>
          </div>
        </div>

        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success)' }}>
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="summary-chip-val">{stats.active}</div>
            <div className="summary-chip-lbl">Active Drives</div>
          </div>
        </div>

        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'rgba(99, 102, 241, 0.15)', color: '#6366f1' }}>
            <Calendar size={20} />
          </div>
          <div>
            <div className="summary-chip-val">{stats.upcoming}</div>
            <div className="summary-chip-lbl">Upcoming Drives</div>
          </div>
        </div>

        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
            <Award size={20} />
          </div>
          <div>
            <div className="summary-chip-val">₹{stats.highestCtc} LPA</div>
            <div className="summary-chip-lbl">Peak Package CTC</div>
          </div>
        </div>
      </div>

      {/* Filter Component */}
      <CompanyFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        industry={industry}
        setIndustry={setIndustry}
        status={status}
        setStatus={setStatus}
        minCtc={minCtc}
        setMinCtc={setMinCtc}
        totalResults={filteredCompanies.length}
        onReset={handleResetFilters}
      />

      {/* Table & Pagination */}
      <div className="company-table-card">
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading company records...</div>
        ) : paginatedCompanies.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No company drives match the selected filter criteria.</div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                  {columns.map(col => (
                    <th key={col.key} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                      {col.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedCompanies.map((row, idx) => (
                  <tr key={row.id || idx} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = ''}>
                    {columns.map(col => (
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
        <div style={{ padding: '0.75rem 1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            Showing <strong>{paginatedCompanies.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}</strong> to <strong>{Math.min(currentPage * pageSize, filteredCompanies.length)}</strong> of <strong>{filteredCompanies.length}</strong> entries
          </span>
          <Pagination
            currentPage={currentPage}
            totalCount={filteredCompanies.length}
            pageSize={pageSize}
            onPageChange={(page) => setCurrentPage(page)}
            onPageSizeChange={(sz) => { setPageSize(sz); setCurrentPage(1); }}
          />
        </div>
      </div>

      {/* Add / Edit Company Modal */}
      {isAddEditOpen && (
        <CompanyFormModal
          isOpen={isAddEditOpen}
          onClose={() => setIsAddEditOpen(false)}
          onSubmit={handleSaveCompany}
          initialData={selectedCompany}
        />
      )}

      {/* View Company Details Modal */}
      {isDetailsOpen && (
        <CompanyDetailsModal
          isOpen={isDetailsOpen}
          onClose={() => setIsDetailsOpen(false)}
          company={detailCompany}
          onToggleStatus={handleToggleStatus}
        />
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteOpen && (
        <Modal
          isOpen={isDeleteOpen}
          onClose={() => setIsDeleteOpen(false)}
          title="Delete Company Recruitment Drive"
          size="sm"
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsDeleteOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" leftIcon={<Trash2 size={16} />} onClick={handleConfirmDelete}>
                Delete Drive
              </Button>
            </>
          }
        >
          <div style={{ padding: '0.5rem 0', color: 'var(--text-primary)', fontSize: '0.875rem' }}>
            Are you sure you want to delete the campus drive listing for{' '}
            <strong>{companyToDelete?.name}</strong> ({companyToDelete?.role})?
            <p style={{ fontSize: '0.8125rem', color: 'var(--danger)', marginTop: '0.5rem' }}>
              ⚠️ This will remove the recruitment drive and all student application mappings.
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CompanyList;
