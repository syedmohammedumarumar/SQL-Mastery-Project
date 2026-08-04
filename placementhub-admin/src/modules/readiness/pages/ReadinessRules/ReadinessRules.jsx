import React, { useState, useEffect, useContext, useMemo } from 'react';
import {
  ShieldCheck, FileCheck, Sparkles, Plus, Edit3, Trash2, Search,
  Award, CheckCircle2, AlertTriangle, FileSpreadsheet, Users, Lightbulb
} from 'lucide-react';
import { AdminContext } from '../../../../context/AdminContext';
import { useNotification } from '../../../../context/NotificationContext';
import { Button, Input, Table, Modal } from '../../../../components';
import { RuleModal } from '../../components/RuleModal';
import { ResumeEvaluator } from '../../components/ResumeEvaluator';
import {
  getReadinessRules, addReadinessRule, updateReadinessRule, deleteReadinessRule,
  getStudentReadinessList
} from '../../../../services/readinessService';
import './ReadinessRules.css';

export const ReadinessRules = () => {
  const { setActivePageTitle } = useContext(AdminContext);
  const { addNotification } = useNotification();

  const [activeTab, setActiveTab] = useState('tracker'); // 'tracker' | 'evaluator' | 'rules'
  const [searchTerm, setSearchTerm] = useState('');

  // Data states
  const [rules, setRules] = useState([]);
  const [studentReadiness, setStudentReadiness] = useState([]);

  // Modals state
  const [isRuleModalOpen, setIsRuleModalOpen] = useState(false);
  const [selectedRule, setSelectedRule] = useState(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [ruleToDelete, setRuleToDelete] = useState(null);

  useEffect(() => {
    setActivePageTitle('Placement Readiness & ATS Analysis');
    loadData();
  }, [setActivePageTitle]);

  const loadData = async () => {
    try {
      const [rRules, sReadiness] = await Promise.all([
        getReadinessRules(),
        getStudentReadinessList()
      ]);
      setRules(Array.isArray(rRules) ? rRules : []);
      setStudentReadiness(Array.isArray(sReadiness) ? sReadiness : []);
    } catch (error) {
      console.error('Error loading readiness data:', error);
    }
  };

  // Filtered Student Tracker
  const filteredStudents = useMemo(() => {
    if (!searchTerm.trim()) return studentReadiness;
    const q = searchTerm.toLowerCase();
    return studentReadiness.filter(
      (s) =>
        s.studentName.toLowerCase().includes(q) ||
        s.usn.toLowerCase().includes(q) ||
        s.dept.toLowerCase().includes(q)
    );
  }, [studentReadiness, searchTerm]);

  // Handlers for Rules
  const handleSaveRule = (data) => {
    if (selectedRule) {
      updateReadinessRule(selectedRule.id, data);
      addNotification(`Updated readiness policy ${data.name}`, 'success');
    } else {
      addReadinessRule(data);
      addNotification(`Published new readiness policy ${data.name}`, 'success');
    }
    loadData();
  };

  const handleConfirmDelete = () => {
    if (!ruleToDelete) return;
    deleteReadinessRule(ruleToDelete.id);
    addNotification(`Deleted rule ${ruleToDelete.name}`, 'info');
    setIsDeleteOpen(false);
    setRuleToDelete(null);
    loadData();
  };

  // Export CSV
  const handleExportCSV = () => {
    if (studentReadiness.length === 0) return;
    const headers = 'ID,Student,USN,Dept,OverallScore,ATSResumeScore,MockTestScore,Status\n';
    const rows = studentReadiness
      .map(
        (s) =>
          `"${s.id}","${s.studentName}","${s.usn}","${s.dept}","${s.overallScore}","${s.atsResumeScore}","${s.mockTestScore}","${s.status}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `student_readiness_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addNotification(`Exported student readiness scores to CSV`, 'info');
  };

  // Student Readiness Table Columns
  const trackerColumns = [
    {
      key: 'studentName',
      title: 'Student Details',
      render: (row) => (
        <div>
          <strong style={{ color: 'var(--text-primary)' }}>{row.studentName}</strong>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.usn} • {row.dept}</div>
        </div>
      )
    },
    {
      key: 'overallScore',
      title: 'Overall Readiness Score',
      render: (row) => (
        <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1rem' }}>
          {row.overallScore}% Score
        </div>
      )
    },
    {
      key: 'atsResumeScore',
      title: 'ATS Resume Score',
      render: (row) => (
        <div>
          <span style={{ fontWeight: 700, color: row.atsResumeScore >= 80 ? 'var(--success)' : 'var(--warning)' }}>
            {row.atsResumeScore}% ATS
          </span>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {row.resumeVerified ? 'Verified PDF' : 'Needs Verification'}
          </div>
        </div>
      )
    },
    {
      key: 'mockTestScore',
      title: 'Mock Assessment',
      render: (row) => (
        <span style={{ fontWeight: 700, color: row.mockTestScore >= 75 ? 'var(--success)' : 'var(--danger)' }}>
          {row.mockTestScore}% Score
        </span>
      )
    },
    {
      key: 'status',
      title: 'Eligibility Status',
      render: (row) => {
        const cls =
          row.status === 'Placement Ready' ? 'badge-active' :
          row.status === 'Needs Improvement' ? 'badge-upcoming' : 'badge-closing';
        return <span className={`drive-badge ${cls}`}>{row.status}</span>;
      }
    }
  ];

  return (
    <div className="readiness-page">
      {/* Header */}
      <div className="readiness-header">
        <div className="readiness-header-title">
          <h2>Placement Readiness & Resume ATS Checker</h2>
          <p>Configure readiness benchmark criteria, run AI ATS resume evaluations, and track student batch preparedness.</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="secondary" leftIcon={<FileSpreadsheet size={16} />} onClick={handleExportCSV}>
            Export Report
          </Button>

          {activeTab === 'rules' && (
            <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => { setSelectedRule(null); setIsRuleModalOpen(true); }}>
              Configure Rule
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="lms-tabs-bar">
        <button
          type="button"
          className={`lms-tab-btn ${activeTab === 'tracker' ? 'active' : ''}`}
          onClick={() => setActiveTab('tracker')}
        >
          <Award size={16} /> Student Batch Readiness Matrix ({studentReadiness.length})
        </button>

        <button
          type="button"
          className={`lms-tab-btn ${activeTab === 'evaluator' ? 'active' : ''}`}
          onClick={() => setActiveTab('evaluator')}
        >
          <Sparkles size={16} /> Resume ATS Evaluator Tool
        </button>

        <button
          type="button"
          className={`lms-tab-btn ${activeTab === 'rules' ? 'active' : ''}`}
          onClick={() => setActiveTab('rules')}
        >
          <ShieldCheck size={16} /> Benchmark Criteria Rules ({rules.length})
        </button>
      </div>

      {/* Tab 1: Student Readiness Tracker */}
      {activeTab === 'tracker' && (
        <div className="exp-table-card">
          <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
            <Input
              placeholder="Search student by name, USN, or department..."
              leftIcon={<Search size={16} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              clearable
              onClear={() => setSearchTerm('')}
            />
          </div>
          {filteredStudents.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No student readiness records found.</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                    {trackerColumns.map(col => (
                      <th key={col.key} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                        {col.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((row, idx) => (
                    <tr key={row.id || idx} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = ''}>
                      {trackerColumns.map(col => (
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

      {/* Tab 2: Resume Evaluator */}
      {activeTab === 'evaluator' && <ResumeEvaluator />}

      {/* Tab 3: Rules Configurator */}
      {activeTab === 'rules' && (
        <div className="rules-cards-grid">
          {rules.map((rule) => (
            <div key={rule.id} className="rule-card">
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <div className="rule-card-title">{rule.name}</div>
                  <div className="rule-card-dept">{rule.dept}</div>
                </div>
                <span className="drive-badge badge-active">{rule.status}</span>
              </div>

              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <div>Min CGPA Cutoff: <strong style={{ color: 'var(--primary)' }}>{rule.minCgpa}+ CGPA</strong></div>
                <div>Max Backlogs Allowed: <strong>{rule.maxBacklogs}</strong></div>
                <div>Min Mock Test Score: <strong style={{ color: 'var(--success)' }}>{rule.minMockScore}%</strong></div>
                <div>Resume Verification Required: <strong>{rule.requireResumeApproval ? 'Yes' : 'No'}</strong></div>
              </div>

              {rule.requiredSkills && (
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                    Mandatory Skill Benchmarks
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {rule.requiredSkills.map((sk, i) => (
                      <span key={i} className="skill-chip">{sk}</span>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.625rem', marginTop: 'auto' }}>
                <button type="button" className="action-btn-icon" title="Edit Rule" onClick={() => { setSelectedRule(rule); setIsRuleModalOpen(true); }}>
                  <Edit3 size={14} />
                </button>
                <button type="button" className="action-btn-icon danger" title="Delete Rule" onClick={() => { setRuleToDelete(rule); setIsDeleteOpen(true); }}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Rule Modal */}
      {isRuleModalOpen && (
        <RuleModal
          isOpen={isRuleModalOpen}
          onClose={() => setIsRuleModalOpen(false)}
          onSubmit={handleSaveRule}
          initialData={selectedRule}
        />
      )}

      {/* Delete Rule Confirmation Modal */}
      {isDeleteOpen && (
        <Modal
          isOpen={isDeleteOpen}
          onClose={() => setIsDeleteOpen(false)}
          title="Delete Readiness Rule"
          size="sm"
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsDeleteOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" leftIcon={<Trash2 size={16} />} onClick={handleConfirmDelete}>
                Delete Rule
              </Button>
            </>
          }
        >
          <div style={{ padding: '0.5rem 0', color: 'var(--text-primary)', fontSize: '0.875rem' }}>
            Are you sure you want to delete policy rule <strong>{ruleToDelete?.name}</strong>?
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ReadinessRules;
