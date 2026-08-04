import React, { useState, useEffect, useContext, useMemo } from 'react';
import {
  UserPlus, Upload, Eye, Edit3, Trash2, Users, CheckCircle2,
  Clock, AlertTriangle, FileSpreadsheet, Award, Hash, Download
} from 'lucide-react';
import { AdminContext } from '../../../../context/AdminContext';
import { useNotification } from '../../../../context/NotificationContext';
import { Button, Pagination, Modal } from '../../../../components';
import { StudentFilter } from '../../components/StudentFilter/StudentFilter';
import { StudentFormModal } from '../../components/StudentFormModal';
import { StudentDetailsModal } from '../../components/StudentDetailsModal';
import { BulkUploadModal } from '../../components/BulkUploadModal';
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  bulkImportStudents
} from '../../../../services/studentService';
import './StudentList.css';

export const StudentList = () => {
  const { setActivePageTitle } = useContext(AdminContext);
  const { addNotification } = useNotification();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [department, setDepartment] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [batch, setBatch] = useState('ALL');
  const [minCgpa, setMinCgpa] = useState('0');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modals state
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [detailStudent, setDetailStudent] = useState(null);

  const [isBulkOpen, setIsBulkOpen] = useState(false);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);

  useEffect(() => {
    setActivePageTitle('Student Directory & Profiles');
    fetchStudents();
  }, [setActivePageTitle]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const data = await getStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching students:', error);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter logic
  const filteredStudents = useMemo(() => {
    if (!Array.isArray(students)) return [];
    return students.filter((item) => {
      // Search term
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesName = item.name?.toLowerCase().includes(query);
        const matchesUsn = item.usn?.toLowerCase().includes(query);
        const matchesEmail = item.email?.toLowerCase().includes(query);
        const matchesSkill = item.skills?.some((s) => s.toLowerCase().includes(query));
        if (!matchesName && !matchesUsn && !matchesEmail && !matchesSkill) return false;
      }

      // Department
      if (department !== 'ALL' && item.department !== department) return false;

      // Status
      if (status !== 'ALL' && item.status !== status) return false;

      // Batch
      if (batch !== 'ALL' && item.batch !== batch) return false;

      // CGPA
      if (parseFloat(minCgpa) > 0 && parseFloat(item.cgpa || 0) < parseFloat(minCgpa)) return false;

      return true;
    });
  }, [students, searchTerm, department, status, batch, minCgpa]);

  // Paginated students
  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredStudents.slice(start, start + pageSize);
  }, [filteredStudents, currentPage, pageSize]);

  // Stats calculation
  const stats = useMemo(() => {
    if (!Array.isArray(students)) return { total: 0, placed: 0, inProcess: 0, unplaced: 0, placementRate: 0 };
    const total = students.length;
    const placed = students.filter((s) => s.status === 'Placed').length;
    const inProcess = students.filter((s) => s.status === 'In Process').length;
    const unplaced = students.filter((s) => s.status === 'Unplaced').length;
    const placementRate = total > 0 ? Math.round((placed / total) * 100) : 0;
    return { total, placed, inProcess, unplaced, placementRate };
  }, [students]);

  // Handlers
  const handleResetFilters = () => {
    setSearchTerm('');
    setDepartment('ALL');
    setStatus('ALL');
    setBatch('ALL');
    setMinCgpa('0');
    setCurrentPage(1);
  };

  const handleOpenAdd = () => {
    setSelectedStudent(null);
    setIsAddEditOpen(true);
  };

  const handleOpenEdit = (student) => {
    setSelectedStudent(student);
    setIsAddEditOpen(true);
  };

  const handleOpenDetails = (student) => {
    setDetailStudent(student);
    setIsDetailsOpen(true);
  };

  const handleOpenDelete = (student) => {
    setStudentToDelete(student);
    setIsDeleteOpen(true);
  };

  const handleSaveStudent = async (formData) => {
    if (selectedStudent) {
      await updateStudent(selectedStudent.id, formData);
      addNotification(`Updated student details for ${formData.name}`, 'success');
    } else {
      await addStudent(formData);
      addNotification(`Registered new student ${formData.name}`, 'success');
    }
    fetchStudents();
  };

  const handleConfirmDelete = async () => {
    if (!studentToDelete) return;
    await deleteStudent(studentToDelete.id);
    addNotification(`Deleted student record for ${studentToDelete.name}`, 'info');
    setIsDeleteOpen(false);
    setStudentToDelete(null);
    fetchStudents();
  };

  const handleBulkUploadSuccess = async (importedList) => {
    const count = await bulkImportStudents(importedList);
    addNotification(`Bulk imported ${count} new student records!`, 'success');
    fetchStudents();
  };

  // Export CSV of filtered students
  const handleExportCSV = () => {
    if (filteredStudents.length === 0) {
      addNotification('No student records to export.', 'warning');
      return;
    }
    const headers = 'USN,Name,Email,Phone,Department,Batch,CGPA,Status,CompanyPlaced\n';
    const rows = filteredStudents
      .map(
        (s) =>
          `"${s.usn}","${s.name}","${s.email}","${s.phone || ''}","${s.department}","${s.batch}","${s.cgpa}","${s.status}","${s.companyPlaced || ''}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `students_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addNotification(`Exported ${filteredStudents.length} student records to CSV`, 'info');
  };

  // Table Column Definitions
  const columns = [
    {
      key: 'name',
      title: 'Student Details',
      render: (row) => (
        <div className="student-name-cell">
          <div className="student-avatar-sm">
            {row.name ? row.name.charAt(0).toUpperCase() : 'S'}
          </div>
          <div>
            <div className="student-name-text">{row.name}</div>
            <div className="student-usn-text">{row.usn}</div>
          </div>
        </div>
      )
    },
    {
      key: 'department',
      title: 'Dept / Batch',
      render: (row) => (
        <div>
          <strong style={{ color: 'var(--text-primary)' }}>{row.department}</strong>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Batch of {row.batch}</div>
        </div>
      )
    },
    {
      key: 'cgpa',
      title: 'CGPA',
      render: (row) => (
        <div>
          <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{row.cgpa}</span>
          {row.backlogs > 0 ? (
            <span style={{ fontSize: '0.75rem', color: 'var(--danger)', marginLeft: '0.35rem' }}>
              ({row.backlogs} backlog)
            </span>
          ) : (
            <span style={{ fontSize: '0.75rem', color: 'var(--success)', marginLeft: '0.35rem' }}>
              (Clean)
            </span>
          )}
        </div>
      )
    },
    {
      key: 'status',
      title: 'Placement Status',
      render: (row) => {
        const cls =
          row.status === 'Placed' ? 'badge-active' :
          row.status === 'In Process' ? 'badge-upcoming' : 'badge-closing';
        return (
          <div>
            <span className={`drive-badge ${cls}`}>{row.status}</span>
            {row.status === 'Placed' && row.companyPlaced && (
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                {row.companyPlaced}
              </div>
            )}
          </div>
        );
      }
    },
    {
      key: 'skills',
      title: 'Top Skills',
      render: (row) => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', maxWidth: '200px' }}>
          {row.skills && row.skills.slice(0, 3).map((sk, idx) => (
            <span
              key={idx}
              style={{
                fontSize: '0.75rem',
                padding: '0.1rem 0.4rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-tertiary)',
                color: 'var(--text-secondary)'
              }}
            >
              {sk}
            </span>
          ))}
          {row.skills && row.skills.length > 3 && (
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              +{row.skills.length - 3}
            </span>
          )}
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
            title="Edit Student"
            onClick={() => handleOpenEdit(row)}
          >
            <Edit3 size={15} />
          </button>
          <button
            type="button"
            className="action-btn-icon danger"
            title="Delete Student"
            onClick={() => handleOpenDelete(row)}
          >
            <Trash2 size={15} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="student-list-page">
      {/* Header */}
      <div className="student-list-header">
        <div className="student-list-header-title">
          <h2>Student Management</h2>
          <p>Register, track, filter, and manage campus placement profiles for all students.</p>
        </div>

        <div className="student-list-header-btns">
          <Button variant="secondary" leftIcon={<FileSpreadsheet size={16} />} onClick={handleExportCSV}>
            Export CSV
          </Button>

          <Button variant="secondary" leftIcon={<Upload size={16} />} onClick={() => setIsBulkOpen(true)}>
            Bulk Import
          </Button>

          <Button variant="primary" leftIcon={<UserPlus size={16} />} onClick={handleOpenAdd}>
            Add Student
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="student-summary-cards">
        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
            <Users size={20} />
          </div>
          <div>
            <div className="summary-chip-val">{stats.total}</div>
            <div className="summary-chip-lbl">Total Students</div>
          </div>
        </div>

        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success)' }}>
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="summary-chip-val">{stats.placed} ({stats.placementRate}%)</div>
            <div className="summary-chip-lbl">Placed Students</div>
          </div>
        </div>

        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'rgba(99, 102, 241, 0.15)', color: '#6366f1' }}>
            <Clock size={20} />
          </div>
          <div>
            <div className="summary-chip-val">{stats.inProcess}</div>
            <div className="summary-chip-lbl">In Process</div>
          </div>
        </div>

        <div className="summary-chip-card">
          <div className="summary-chip-icon" style={{ backgroundColor: 'var(--warning-bg)', color: 'var(--warning)' }}>
            <AlertTriangle size={20} />
          </div>
          <div>
            <div className="summary-chip-val">{stats.unplaced}</div>
            <div className="summary-chip-lbl">Unplaced / Seeking</div>
          </div>
        </div>
      </div>

      {/* Filter Component */}
      <StudentFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        department={department}
        setDepartment={setDepartment}
        status={status}
        setStatus={setStatus}
        batch={batch}
        setBatch={setBatch}
        minCgpa={minCgpa}
        setMinCgpa={setMinCgpa}
        totalResults={filteredStudents.length}
        onReset={handleResetFilters}
      />

      {/* Table & Pagination */}
      <div className="student-table-card">
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading student records...</div>
        ) : paginatedStudents.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No student records match the selected filter criteria.</div>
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
                {paginatedStudents.map((row, idx) => (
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
            Showing <strong>{paginatedStudents.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}</strong> to <strong>{Math.min(currentPage * pageSize, filteredStudents.length)}</strong> of <strong>{filteredStudents.length}</strong> entries
          </span>
          <Pagination
            currentPage={currentPage}
            totalCount={filteredStudents.length}
            pageSize={pageSize}
            onPageChange={(page) => setCurrentPage(page)}
            onPageSizeChange={(sz) => { setPageSize(sz); setCurrentPage(1); }}
          />
        </div>
      </div>

      {/* Add / Edit Student Modal */}
      {isAddEditOpen && (
        <StudentFormModal
          isOpen={isAddEditOpen}
          onClose={() => setIsAddEditOpen(false)}
          onSubmit={handleSaveStudent}
          initialData={selectedStudent}
        />
      )}

      {/* View Student Details Modal */}
      {isDetailsOpen && (
        <StudentDetailsModal
          isOpen={isDetailsOpen}
          onClose={() => setIsDetailsOpen(false)}
          student={detailStudent}
        />
      )}

      {/* Bulk Import Modal */}
      {isBulkOpen && (
        <BulkUploadModal
          isOpen={isBulkOpen}
          onClose={() => setIsBulkOpen(false)}
          onUploadSuccess={handleBulkUploadSuccess}
        />
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteOpen && (
        <Modal
          isOpen={isDeleteOpen}
          onClose={() => setIsDeleteOpen(false)}
          title="Delete Student Record"
          size="sm"
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsDeleteOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" leftIcon={<Trash2 size={16} />} onClick={handleConfirmDelete}>
                Delete Student
              </Button>
            </>
          }
        >
          <div style={{ padding: '0.5rem 0', color: 'var(--text-primary)', fontSize: '0.875rem' }}>
            Are you sure you want to permanently delete the student profile for{' '}
            <strong>{studentToDelete?.name}</strong> ({studentToDelete?.usn})?
            <p style={{ fontSize: '0.8125rem', color: 'var(--danger)', marginTop: '0.5rem' }}>
              ⚠️ This action will erase all associated interview logs, applied drives, and resume records.
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default StudentList;
