import React, { useState, useEffect, useContext, useMemo } from 'react';
import {
  MessageSquare, Plus, Eye, Edit3, Trash2, CheckCircle2,
  AlertTriangle, Clock, Award, Building2, FileSpreadsheet, ShieldCheck
} from 'lucide-react';
import { AdminContext } from '../../../../context/AdminContext';
import { useNotification } from '../../../../context/NotificationContext';
import { Button, Pagination, Modal } from '../../../../components';
import { ExperienceFilter } from '../../components/ExperienceFilter/ExperienceFilter';
import { ExperienceFormModal } from '../../components/ExperienceFormModal';
import { ExperienceDetailsModal } from '../../components/ExperienceDetailsModal';
import {
  getExperiences,
  addExperience,
  updateExperience,
  deleteExperience,
  updateModerationStatus
} from '../../../../services/interviewService';
import './ExperienceList.css';

export const ExperienceList = () => {
  const { setActivePageTitle } = useContext(AdminContext);
  const { addNotification } = useNotification();

  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [company, setCompany] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [difficulty, setDifficulty] = useState('ALL');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modals state
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [selectedExp, setSelectedExp] = useState(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [detailExp, setDetailExp] = useState(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [expToDelete, setExpToDelete] = useState(null);

  useEffect(() => {
    setActivePageTitle('Interview Experience Moderation');
    fetchExperiences();
  }, [setActivePageTitle]);

  const fetchExperiences = async () => {
    setLoading(true);
    try {
      const data = await getExperiences();
      setExperiences(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching experiences:', error);
      setExperiences([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter logic
  const filteredExperiences = useMemo(() => {
    if (!Array.isArray(experiences)) return [];
    return experiences.filter((item) => {
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesStudent = item.studentName?.toLowerCase().includes(query);
        const matchesUsn = item.usn?.toLowerCase().includes(query);
        const matchesCompany = item.company?.toLowerCase().includes(query);
        const matchesRole = item.role?.toLowerCase().includes(query);
        const matchesQuestion = item.technicalQuestions?.some((q) => q.toLowerCase().includes(query));
        if (!matchesStudent && !matchesUsn && !matchesCompany && !matchesRole && !matchesQuestion) return false;
      }

      if (company !== 'ALL' && item.company !== company) return false;
      if (status !== 'ALL' && item.status !== status) return false;
      if (difficulty !== 'ALL' && item.difficulty !== difficulty) return false;

      return true;
    });
  }, [experiences, searchTerm, company, status, difficulty]);

  // Paginated experiences
  const paginatedExperiences = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredExperiences.slice(start, start + pageSize);
  }, [filteredExperiences, currentPage, pageSize]);

  // Stats calculation
  const stats = useMemo(() => {
    const total = experiences.length;
    const approved = experiences.filter((e) => e.status === 'Approved').length;
    const pending = experiences.filter((e) => e.status === 'Pending Review').length;
    const flagged = experiences.filter((e) => e.status === 'Flagged').length;
    return { total, approved, pending, flagged };
  }, [experiences]);

  // Handlers
  const handleResetFilters = () => {
    setSearchTerm('');
    setCompany('ALL');
    setStatus('ALL');
    setDifficulty('ALL');
    setCurrentPage(1);
  };

  const handleOpenAdd = () => {
    setSelectedExp(null);
    setIsAddEditOpen(true);
  };

  const handleOpenEdit = (exp) => {
    setSelectedExp(exp);
    setIsAddEditOpen(true);
  };

  const handleOpenDetails = (exp) => {
    setDetailExp(exp);
    setIsDetailsOpen(true);
  };

  const handleOpenDelete = (exp) => {
    setExpToDelete(exp);
    setIsDeleteOpen(true);
  };

  const handleSaveExp = (formData) => {
    if (selectedExp) {
      updateExperience(selectedExp.id, formData);
      addNotification(`Updated interview log for ${formData.studentName}`, 'success');
    } else {
      addExperience(formData);
      addNotification(`Added interview experience for ${formData.studentName}`, 'success');
    }
    fetchExperiences();
  };

  const handleConfirmDelete = () => {
    if (!expToDelete) return;
    deleteExperience(expToDelete.id);
    addNotification(`Deleted experience post by ${expToDelete.studentName}`, 'info');
    setIsDeleteOpen(false);
    setExpToDelete(null);
    fetchExperiences();
  };

  const handleModerationChange = (id, newStatus) => {
    updateModerationStatus(id, newStatus);
    addNotification(`Updated moderation status to "${newStatus}"`, 'success');
    fetchExperiences();
    if (detailExp && detailExp.id === id) {
      setDetailExp((prev) => ({ ...prev, status: newStatus }));
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    if (filteredExperiences.length === 0) {
      addNotification('No interview experience records to export.', 'warning');
      return;
    }
    const headers = 'ID,Student,USN,Company,Role,Verdict,Difficulty,Status,SubmittedDate\n';
    const rows = filteredExperiences
      .map(
        (e) =>
          `"${e.id}","${e.studentName}","${e.usn}","${e.company}","${e.role}","${e.verdict}","${e.difficulty}","${e.status}","${e.submittedDate || ''}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `interview_experiences_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addNotification(`Exported ${filteredExperiences.length} interview records to CSV`, 'info');
  };

  // Table Columns
  const columns = [
    {
      key: 'studentName',
      title: 'Student Details',
      render: (row) => (
        <div>
          <strong style={{ color: 'var(--text-primary)' }}>{row.studentName}</strong>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.usn}</div>
        </div>
      )
    },
    {
      key: 'company',
      title: 'Company & Role',
      render: (row) => (
        <div>
          <strong style={{ color: 'var(--text-primary)' }}>{row.company}</strong>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{row.role}</div>
        </div>
      )
    },
    {
      key: 'verdict',
      title: 'Verdict & Difficulty',
      render: (row) => {
        const isSelected = row.verdict?.toLowerCase().includes('selected');
        return (
          <div>
            <span style={{ fontWeight: 700, color: isSelected ? 'var(--success)' : 'var(--danger)', fontSize: '0.8125rem' }}>
              {row.verdict}
            </span>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Difficulty: <strong>{row.difficulty}</strong>
            </div>
          </div>
        );
      }
    },
    {
      key: 'status',
      title: 'Moderation Status',
      render: (row) => {
        const cls =
          row.status === 'Approved' ? 'badge-active' :
          (row.status === 'Pending' || row.status === 'Pending Review') ? 'badge-upcoming' : 'badge-closing';
        return <span className={`drive-badge ${cls}`}>{row.status}</span>;
      }
    },
    {
      key: 'questionsCount',
      title: 'Questions Logged',
      render: (row) => (
        <span style={{ fontWeight: 600, color: 'var(--primary)' }}>
          {(row.technicalQuestions?.length || 0) + (row.codingQuestions?.length || 0)} Questions
        </span>
      )
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (row) => (
        <div className="action-btn-group">
          {row.status !== 'Approved' && (
            <button
              type="button"
              className="action-btn-icon"
              style={{ color: 'var(--success)', borderColor: 'rgba(16, 185, 129, 0.3)' }}
              title="Approve Experience"
              onClick={() => handleModerationChange(row.id, 'Approved')}
            >
              <CheckCircle2 size={15} />
            </button>
          )}
          {row.status !== 'Rejected' && (
            <button
              type="button"
              className="action-btn-icon danger"
              title="Reject Experience"
              onClick={() => handleModerationChange(row.id, 'Rejected')}
            >
              <AlertTriangle size={15} />
            </button>
          )}
          <button type="button" className="action-btn-icon" title="View Details" onClick={() => handleOpenDetails(row)}>
            <Eye size={15} />
          </button>
          <button type="button" className="action-btn-icon" title="Edit Experience" onClick={() => handleOpenEdit(row)}>
            <Edit3 size={15} />
          </button>
          <button type="button" className="action-btn-icon danger" title="Delete Log" onClick={() => handleOpenDelete(row)}>
            <Trash2 size={15} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="exp-list-page">
      {/* Header */}
      <div className="exp-list-header">
        <div className="exp-list-header-title">
          <h2>Interview Experience Management</h2>
          <p>Moderate student-submitted interview experiences, questions asked, and preparation tips.</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="secondary" leftIcon={<FileSpreadsheet size={16} />} onClick={handleExportCSV}>
            Export CSV
          </Button>
          <Button variant="primary" leftIcon={<Plus size={16} />} onClick={handleOpenAdd}>
            Add Experience
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="exp-summary-cards">
        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
            <MessageSquare size={20} />
          </div>
          <div>
            <div className="summary-chip-val">{stats.total}</div>
            <div className="summary-chip-lbl">Total Experiences</div>
          </div>
        </div>

        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success)' }}>
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="summary-chip-val">{stats.approved}</div>
            <div className="summary-chip-lbl">Approved Posts</div>
          </div>
        </div>

        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'rgba(99, 102, 241, 0.15)', color: '#6366f1' }}>
            <Clock size={20} />
          </div>
          <div>
            <div className="summary-chip-val">{stats.pending}</div>
            <div className="summary-chip-lbl">Pending Review</div>
          </div>
        </div>

        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'var(--warning-bg)', color: 'var(--warning)' }}>
            <AlertTriangle size={20} />
          </div>
          <div>
            <div className="summary-chip-val">{stats.flagged}</div>
            <div className="summary-chip-lbl">Flagged Posts</div>
          </div>
        </div>
      </div>

      {/* Filter Component */}
      <ExperienceFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        company={company}
        setCompany={setCompany}
        status={status}
        setStatus={setStatus}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        totalResults={filteredExperiences.length}
        onReset={handleResetFilters}
      />

      {/* Table & Pagination */}
      <div className="exp-table-card">
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading interview experiences...</div>
        ) : paginatedExperiences.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No interview experiences match the selected filter criteria.</div>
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
                {paginatedExperiences.map((row, idx) => (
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
            Showing <strong>{paginatedExperiences.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}</strong> to <strong>{Math.min(currentPage * pageSize, filteredExperiences.length)}</strong> of <strong>{filteredExperiences.length}</strong> entries
          </span>
          <Pagination
            currentPage={currentPage}
            totalCount={filteredExperiences.length}
            pageSize={pageSize}
            onPageChange={(page) => setCurrentPage(page)}
            onPageSizeChange={(sz) => { setPageSize(sz); setCurrentPage(1); }}
          />
        </div>
      </div>

      {/* Add / Edit Experience Modal */}
      {isAddEditOpen && (
        <ExperienceFormModal
          isOpen={isAddEditOpen}
          onClose={() => setIsAddEditOpen(false)}
          onSubmit={handleSaveExp}
          initialData={selectedExp}
        />
      )}

      {/* View Experience Details Modal */}
      {isDetailsOpen && (
        <ExperienceDetailsModal
          isOpen={isDetailsOpen}
          onClose={() => setIsDetailsOpen(false)}
          experience={detailExp}
          onModerationChange={handleModerationChange}
        />
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteOpen && (
        <Modal
          isOpen={isDeleteOpen}
          onClose={() => setIsDeleteOpen(false)}
          title="Delete Interview Experience"
          size="sm"
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsDeleteOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" leftIcon={<Trash2 size={16} />} onClick={handleConfirmDelete}>
                Delete Log
              </Button>
            </>
          }
        >
          <div style={{ padding: '0.5rem 0', color: 'var(--text-primary)', fontSize: '0.875rem' }}>
            Are you sure you want to delete the interview experience for{' '}
            <strong>{expToDelete?.studentName}</strong> ({expToDelete?.company})?
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ExperienceList;
