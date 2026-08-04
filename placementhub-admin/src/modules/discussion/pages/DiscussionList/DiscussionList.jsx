import React, { useState, useEffect, useContext, useMemo } from 'react';
import {
  MessageSquare, Plus, Eye, Edit3, Trash2, Pin, CheckCircle2,
  AlertTriangle, Clock, FileSpreadsheet, ShieldCheck, ThumbsUp
} from 'lucide-react';
import { AdminContext } from '../../../../context/AdminContext';
import { useNotification } from '../../../../context/NotificationContext';
import { Button, Pagination, Modal } from '../../../../components';
import { DiscussionFilter } from '../../components/DiscussionFilter/DiscussionFilter';
import { DiscussionFormModal } from '../../components/DiscussionFormModal';
import { DiscussionDetailsModal } from '../../components/DiscussionDetailsModal';
import {
  getDiscussions,
  addDiscussion,
  updateDiscussion,
  deleteDiscussion,
  togglePinDiscussion,
  addAdminReply
} from '../../../../services/discussionService';
import './DiscussionList.css';

export const DiscussionList = () => {
  const { setActivePageTitle } = useContext(AdminContext);
  const { addNotification } = useNotification();

  const [discussions, setDiscussions] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [pinnedFilter, setPinnedFilter] = useState('ALL');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modals state
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [selectedDisc, setSelectedDisc] = useState(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [detailDisc, setDetailDisc] = useState(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [discToDelete, setDiscToDelete] = useState(null);

  useEffect(() => {
    setActivePageTitle('Discussion Portal Moderation');
    fetchDiscussions();
  }, [setActivePageTitle]);

  const fetchDiscussions = async () => {
    setLoading(true);
    try {
      const data = await getDiscussions();
      setDiscussions(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching discussions:', error);
      setDiscussions([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter logic
  const filteredDiscussions = useMemo(() => {
    if (!Array.isArray(discussions)) return [];
    return discussions.filter((item) => {
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesTitle = item.title?.toLowerCase().includes(query);
        const matchesAuthor = item.author?.toLowerCase().includes(query);
        const matchesUsn = item.usn?.toLowerCase().includes(query);
        const matchesCategory = item.category?.toLowerCase().includes(query);
        if (!matchesTitle && !matchesAuthor && !matchesUsn && !matchesCategory) return false;
      }

      if (category !== 'ALL' && item.category !== category) return false;
      if (status !== 'ALL' && item.status !== status) return false;
      if (pinnedFilter === 'PINNED' && !item.isPinned) return false;

      return true;
    });
  }, [discussions, searchTerm, category, status, pinnedFilter]);

  // Paginated discussions
  const paginatedDiscussions = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredDiscussions.slice(start, start + pageSize);
  }, [filteredDiscussions, currentPage, pageSize]);

  // Stats calculation
  const stats = useMemo(() => {
    const total = discussions.length;
    const approved = discussions.filter((d) => d.status === 'Approved').length;
    const pending = discussions.filter((d) => d.status === 'Pending Review').length;
    const flagged = discussions.filter((d) => d.status === 'Flagged').length;
    return { total, approved, pending, flagged };
  }, [discussions]);

  // Handlers
  const handleResetFilters = () => {
    setSearchTerm('');
    setCategory('ALL');
    setStatus('ALL');
    setPinnedFilter('ALL');
    setCurrentPage(1);
  };

  const handleOpenAdd = () => {
    setSelectedDisc(null);
    setIsAddEditOpen(true);
  };

  const handleOpenEdit = (disc) => {
    setSelectedDisc(disc);
    setIsAddEditOpen(true);
  };

  const handleOpenDetails = (disc) => {
    setDetailDisc(disc);
    setIsDetailsOpen(true);
  };

  const handleOpenDelete = (disc) => {
    setDiscToDelete(disc);
    setIsDeleteOpen(true);
  };

  const handleSaveDisc = (formData) => {
    if (selectedDisc) {
      updateDiscussion(selectedDisc.id, formData);
      addNotification(`Updated thread ${formData.title}`, 'success');
    } else {
      addDiscussion(formData);
      addNotification(`Posted new discussion thread ${formData.title}`, 'success');
    }
    fetchDiscussions();
  };

  const handleConfirmDelete = () => {
    if (!discToDelete) return;
    deleteDiscussion(discToDelete.id);
    addNotification(`Deleted discussion thread ${discToDelete.title}`, 'info');
    setIsDeleteOpen(false);
    setDiscToDelete(null);
    fetchDiscussions();
  };

  const handleTogglePin = (id) => {
    const updated = togglePinDiscussion(id);
    if (updated) {
      addNotification(`${updated.isPinned ? 'Pinned thread to top' : 'Unpinned thread'}`, 'info');
      fetchDiscussions();
    }
  };

  const handleModerationChange = (id, newStatus) => {
    updateDiscussion(id, { status: newStatus });
    addNotification(`Updated thread moderation status to "${newStatus}"`, 'success');
    fetchDiscussions();
    if (detailDisc && detailDisc.id === id) {
      setDetailDisc((prev) => ({ ...prev, status: newStatus }));
    }
  };

  const handleAddReply = (id, replyText) => {
    const updated = addAdminReply(id, replyText);
    if (updated) {
      addNotification(`Posted official admin response`, 'success');
      fetchDiscussions();
      setDetailDisc(updated);
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    if (filteredDiscussions.length === 0) return;
    const headers = 'ID,Title,Author,USN,Category,Status,Pinned,RepliesCount,PostedDate\n';
    const rows = filteredDiscussions
      .map(
        (d) =>
          `"${d.id}","${d.title}","${d.author}","${d.usn}","${d.category}","${d.status}","${d.isPinned ? 'Yes' : 'No'}","${d.repliesCount || 0}","${d.postedDate}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `discussion_threads_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addNotification(`Exported ${filteredDiscussions.length} threads to CSV`, 'info');
  };

  // Table Columns
  const columns = [
    {
      key: 'title',
      title: 'Thread Title & Author',
      render: (row) => (
        <div>
          <div style={{ fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            {row.isPinned && <Pin size={14} style={{ color: 'var(--primary)', flexShrink: 0 }} />}
            {row.title}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            By <strong>{row.author}</strong> ({row.usn}) • {row.postedDate}
          </div>
        </div>
      )
    },
    {
      key: 'category',
      title: 'Category',
      render: (row) => <span className="skill-chip">{row.category}</span>
    },
    {
      key: 'status',
      title: 'Moderation Status',
      render: (row) => {
        const cls =
          row.status === 'Approved' ? 'badge-active' :
          row.status === 'Pending Review' ? 'badge-upcoming' : 'badge-closing';
        return <span className={`drive-badge ${cls}`}>{row.status}</span>;
      }
    },
    {
      key: 'repliesCount',
      title: 'Replies',
      render: (row) => (
        <span style={{ fontWeight: 700, color: 'var(--primary)' }}>
          {row.repliesCount || row.replies?.length || 0} Replies
        </span>
      )
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (row) => (
        <div className="action-btn-group">
          <button
            type="button"
            className={`action-btn-icon ${row.isPinned ? 'active' : ''}`}
            title={row.isPinned ? 'Unpin Thread' : 'Pin Thread to Top'}
            onClick={() => handleTogglePin(row.id)}
            style={{ color: row.isPinned ? 'var(--primary)' : 'inherit' }}
          >
            <Pin size={15} />
          </button>
          <button type="button" className="action-btn-icon" title="View & Reply" onClick={() => handleOpenDetails(row)}>
            <Eye size={15} />
          </button>
          <button type="button" className="action-btn-icon" title="Edit Thread" onClick={() => handleOpenEdit(row)}>
            <Edit3 size={15} />
          </button>
          <button type="button" className="action-btn-icon danger" title="Delete Thread" onClick={() => handleOpenDelete(row)}>
            <Trash2 size={15} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="disc-list-page">
      {/* Header */}
      <div className="disc-list-header">
        <div className="disc-list-header-title">
          <h2>Discussion Portal Moderation</h2>
          <p>Moderate student questions, official announcements, reply boards, and flag reports.</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="secondary" leftIcon={<FileSpreadsheet size={16} />} onClick={handleExportCSV}>
            Export CSV
          </Button>
          <Button variant="primary" leftIcon={<Plus size={16} />} onClick={handleOpenAdd}>
            New Announcement
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="disc-summary-cards">
        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
            <MessageSquare size={20} />
          </div>
          <div>
            <div className="summary-chip-val">{stats.total}</div>
            <div className="summary-chip-lbl">Total Threads</div>
          </div>
        </div>

        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success)' }}>
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="summary-chip-val">{stats.approved}</div>
            <div className="summary-chip-lbl">Approved Threads</div>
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
      <DiscussionFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        category={category}
        setCategory={setCategory}
        status={status}
        setStatus={setStatus}
        pinnedFilter={pinnedFilter}
        setPinnedFilter={setPinnedFilter}
        totalResults={filteredDiscussions.length}
        onReset={handleResetFilters}
      />

      {/* Table & Pagination */}
      <div className="disc-table-card">
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading discussions...</div>
        ) : paginatedDiscussions.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No discussion threads match the selected filter criteria.</div>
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
                {paginatedDiscussions.map((row, idx) => (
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
            Showing <strong>{paginatedDiscussions.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}</strong> to <strong>{Math.min(currentPage * pageSize, filteredDiscussions.length)}</strong> of <strong>{filteredDiscussions.length}</strong> entries
          </span>
          <Pagination
            currentPage={currentPage}
            totalCount={filteredDiscussions.length}
            pageSize={pageSize}
            onPageChange={(page) => setCurrentPage(page)}
            onPageSizeChange={(sz) => { setPageSize(sz); setCurrentPage(1); }}
          />
        </div>
      </div>

      {/* Add / Edit Discussion Modal */}
      {isAddEditOpen && (
        <DiscussionFormModal
          isOpen={isAddEditOpen}
          onClose={() => setIsAddEditOpen(false)}
          onSubmit={handleSaveDisc}
          initialData={selectedDisc}
        />
      )}

      {/* View Discussion & Reply Details Modal */}
      {isDetailsOpen && (
        <DiscussionDetailsModal
          isOpen={isDetailsOpen}
          onClose={() => setIsDetailsOpen(false)}
          discussion={detailDisc}
          onModerationChange={handleModerationChange}
          onAddReply={handleAddReply}
        />
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteOpen && (
        <Modal
          isOpen={isDeleteOpen}
          onClose={() => setIsDeleteOpen(false)}
          title="Delete Discussion Thread"
          size="sm"
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsDeleteOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" leftIcon={<Trash2 size={16} />} onClick={handleConfirmDelete}>
                Delete Thread
              </Button>
            </>
          }
        >
          <div style={{ padding: '0.5rem 0', color: 'var(--text-primary)', fontSize: '0.875rem' }}>
            Are you sure you want to delete thread <strong>{discToDelete?.title}</strong>?
          </div>
        </Modal>
      )}
    </div>
  );
};

export default DiscussionList;
