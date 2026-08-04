import React, { useState, useEffect, useContext, useMemo } from 'react';
import {
  BookOpen, FileText, HelpCircle, Plus, Edit3, Trash2, Search,
  ExternalLink, Clock, CheckCircle2
} from 'lucide-react';
import { AdminContext } from '../../../../context/AdminContext';
import { useNotification } from '../../../../context/NotificationContext';
import { Button, Input, Table, Modal } from '../../../../components';
import { RoadmapModal } from '../../components/RoadmapModal';
import { ResourceModal } from '../../components/ResourceModal';
import { MockTestModal } from '../../components/MockTestModal';
import {
  getRoadmaps, addRoadmap, updateRoadmap, deleteRoadmap,
  getResources, addResource, updateResource, deleteResource,
  getMockTests, addMockTest, updateMockTest, deleteMockTest
} from '../../../../services/learningService';
import './Roadmaps.css';

export const Roadmaps = () => {
  const { setActivePageTitle } = useContext(AdminContext);
  const { addNotification } = useNotification();

  const [activeTab, setActiveTab] = useState('roadmaps'); // 'roadmaps' | 'resources' | 'tests'
  const [searchTerm, setSearchTerm] = useState('');

  // Data states
  const [roadmaps, setRoadmaps] = useState([]);
  const [resources, setResources] = useState([]);
  const [mockTests, setMockTests] = useState([]);

  // Modals state
  const [isRoadmapModalOpen, setIsRoadmapModalOpen] = useState(false);
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);

  const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);

  const [isTestModalOpen, setIsTestModalOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null); // { type, id, title }

  useEffect(() => {
    setActivePageTitle('Learning Management System (LMS)');
    loadAllData();
  }, [setActivePageTitle]);

  const loadAllData = async () => {
    try {
      const [rData, resData, mData] = await Promise.all([
        getRoadmaps(),
        getResources(),
        getMockTests()
      ]);
      setRoadmaps(Array.isArray(rData) ? rData : []);
      setResources(Array.isArray(resData) ? resData : []);
      setMockTests(Array.isArray(mData) ? mData : []);
    } catch (error) {
      console.error('Error loading LMS data:', error);
    }
  };

  // Filtered lists
  const filteredRoadmaps = useMemo(() => {
    if (!searchTerm.trim()) return roadmaps;
    const q = searchTerm.toLowerCase();
    return roadmaps.filter((r) => r.title.toLowerCase().includes(q) || r.category.toLowerCase().includes(q));
  }, [roadmaps, searchTerm]);

  const filteredResources = useMemo(() => {
    if (!searchTerm.trim()) return resources;
    const q = searchTerm.toLowerCase();
    return resources.filter((res) => res.title.toLowerCase().includes(q) || res.category.toLowerCase().includes(q));
  }, [resources, searchTerm]);

  const filteredTests = useMemo(() => {
    if (!searchTerm.trim()) return mockTests;
    const q = searchTerm.toLowerCase();
    return mockTests.filter((t) => t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
  }, [mockTests, searchTerm]);

  // Handlers for Roadmaps
  const handleSaveRoadmap = (data) => {
    if (selectedRoadmap) {
      updateRoadmap(selectedRoadmap.id, data);
      addNotification(`Updated roadmap ${data.title}`, 'success');
    } else {
      addRoadmap(data);
      addNotification(`Published new roadmap ${data.title}`, 'success');
    }
    loadAllData();
  };

  // Handlers for Resources
  const handleSaveResource = (data) => {
    if (selectedResource) {
      updateResource(selectedResource.id, data);
      addNotification(`Updated resource ${data.title}`, 'success');
    } else {
      addResource(data);
      addNotification(`Uploaded new resource ${data.title}`, 'success');
    }
    loadAllData();
  };

  // Handlers for Mock Tests
  const handleSaveTest = (data) => {
    if (selectedTest) {
      updateMockTest(selectedTest.id, data);
      addNotification(`Updated mock test ${data.title}`, 'success');
    } else {
      addMockTest(data);
      addNotification(`Configured new mock test ${data.title}`, 'success');
    }
    loadAllData();
  };

  // Delete Handler
  const handleConfirmDelete = () => {
    if (!itemToDelete) return;
    if (itemToDelete.type === 'roadmap') {
      deleteRoadmap(itemToDelete.id);
      addNotification(`Deleted roadmap ${itemToDelete.title}`, 'info');
    } else if (itemToDelete.type === 'resource') {
      deleteResource(itemToDelete.id);
      addNotification(`Deleted resource ${itemToDelete.title}`, 'info');
    } else if (itemToDelete.type === 'test') {
      deleteMockTest(itemToDelete.id);
      addNotification(`Deleted mock test ${itemToDelete.title}`, 'info');
    }
    setIsDeleteOpen(false);
    setItemToDelete(null);
    loadAllData();
  };

  // Resource Table Columns
  const resourceColumns = [
    {
      key: 'title',
      title: 'Resource Title',
      render: (row) => (
        <div>
          <strong style={{ color: 'var(--text-primary)' }}>{row.title}</strong>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Uploaded: {row.uploadedDate}</div>
        </div>
      )
    },
    {
      key: 'type',
      title: 'Format',
      render: (row) => (
        <span className="skill-chip">{row.type}</span>
      )
    },
    {
      key: 'category',
      title: 'Category',
      render: (row) => <span>{row.category}</span>
    },
    {
      key: 'accessLevel',
      title: 'Access Level',
      render: (row) => (
        <span className="drive-badge badge-active">{row.accessLevel}</span>
      )
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (row) => (
        <div className="action-btn-group">
          <a href={row.fileUrl} target="_blank" rel="noreferrer" className="action-btn-icon" title="View/Download Resource">
            <ExternalLink size={15} />
          </a>
          <button type="button" className="action-btn-icon" title="Edit Resource" onClick={() => { setSelectedResource(row); setIsResourceModalOpen(true); }}>
            <Edit3 size={15} />
          </button>
          <button type="button" className="action-btn-icon danger" title="Delete Resource" onClick={() => { setItemToDelete({ type: 'resource', id: row.id, title: row.title }); setIsDeleteOpen(true); }}>
            <Trash2 size={15} />
          </button>
        </div>
      )
    }
  ];

  // Mock Test Table Columns
  const testColumns = [
    {
      key: 'title',
      title: 'Assessment Title',
      render: (row) => (
        <div>
          <strong style={{ color: 'var(--text-primary)' }}>{row.title}</strong>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.category}</div>
        </div>
      )
    },
    {
      key: 'questions',
      title: 'Questions & Duration',
      render: (row) => (
        <div>
          <strong>{row.totalQuestions || row.questions?.length || 0} Questions</strong>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.durationMinutes} Minutes</div>
        </div>
      )
    },
    {
      key: 'difficulty',
      title: 'Difficulty Level',
      render: (row) => {
        const cls = row.difficulty === 'Easy' ? 'badge-active' : row.difficulty === 'Medium' ? 'badge-upcoming' : 'badge-closing';
        return <span className={`drive-badge ${cls}`}>{row.difficulty}</span>;
      }
    },
    {
      key: 'passingMarks',
      title: 'Passing Cutoff',
      render: (row) => (
        <span style={{ fontWeight: 700, color: 'var(--success)' }}>{row.passingMarks}% Score</span>
      )
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (row) => (
        <div className="action-btn-group">
          <button type="button" className="action-btn-icon" title="Edit Test" onClick={() => { setSelectedTest(row); setIsTestModalOpen(true); }}>
            <Edit3 size={15} />
          </button>
          <button type="button" className="action-btn-icon danger" title="Delete Test" onClick={() => { setItemToDelete({ type: 'test', id: row.id, title: row.title }); setIsDeleteOpen(true); }}>
            <Trash2 size={15} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="lms-page">
      {/* Header */}
      <div className="lms-header">
        <div className="lms-header-title">
          <h2>Learning Management System (LMS)</h2>
          <p>Configure career learning roadmaps, study resources, PDFs, and student mock assessment tests.</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {activeTab === 'roadmaps' && (
            <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => { setSelectedRoadmap(null); setIsRoadmapModalOpen(true); }}>
              New Roadmap
            </Button>
          )}

          {activeTab === 'resources' && (
            <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => { setSelectedResource(null); setIsResourceModalOpen(true); }}>
              Upload Resource
            </Button>
          )}

          {activeTab === 'tests' && (
            <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => { setSelectedTest(null); setIsTestModalOpen(true); }}>
              Add Mock Test
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="lms-tabs-bar">
        <button
          type="button"
          className={`lms-tab-btn ${activeTab === 'roadmaps' ? 'active' : ''}`}
          onClick={() => setActiveTab('roadmaps')}
        >
          <BookOpen size={16} /> Learning Roadmaps ({roadmaps.length})
        </button>

        <button
          type="button"
          className={`lms-tab-btn ${activeTab === 'resources' ? 'active' : ''}`}
          onClick={() => setActiveTab('resources')}
        >
          <FileText size={16} /> Study Materials & PDFs ({resources.length})
        </button>

        <button
          type="button"
          className={`lms-tab-btn ${activeTab === 'tests' ? 'active' : ''}`}
          onClick={() => setActiveTab('tests')}
        >
          <HelpCircle size={16} /> Mock Assessments ({mockTests.length})
        </button>
      </div>

      {/* Search Input */}
      <div style={{ maxWidth: '400px' }}>
        <Input
          placeholder="Search learning materials by title or category..."
          leftIcon={<Search size={16} />}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          clearable
          onClear={() => setSearchTerm('')}
        />
      </div>

      {/* Tab 1: Roadmaps */}
      {activeTab === 'roadmaps' && (
        <div className="lms-cards-grid">
          {filteredRoadmaps.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No learning roadmaps match your search criteria.
            </div>
          ) : (
            filteredRoadmaps.map((item) => (
              <div key={item.id} className="roadmap-card">
                <div className="roadmap-card-header">
                  <div>
                    <div className="roadmap-card-title">{item.title}</div>
                    <div className="roadmap-card-category">{item.category}</div>
                  </div>
                  <span className={`drive-badge ${item.status === 'Published' ? 'badge-active' : 'badge-closing'}`}>
                    {item.status}
                  </span>
                </div>

                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {item.description}
                </p>

                {/* Modules preview */}
                <div className="roadmap-modules-preview">
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', uppercase: true }}>
                    Curriculum Steps ({item.modules?.length || 0} Modules)
                  </span>
                  {item.modules && item.modules.slice(0, 3).map((mod, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <CheckCircle2 size={13} style={{ color: 'var(--primary)' }} />
                      <span>{mod}</span>
                    </div>
                  ))}
                  {item.modules && item.modules.length > 3 && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      +{item.modules.length - 3} more modules
                    </span>
                  )}
                </div>

                <div className="roadmap-card-footer">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)' }}>
                    <Clock size={14} /> {item.durationWeeks} Weeks
                  </div>

                  <div className="action-btn-group">
                    <button type="button" className="action-btn-icon" title="Edit Roadmap" onClick={() => { setSelectedRoadmap(item); setIsRoadmapModalOpen(true); }}>
                      <Edit3 size={14} />
                    </button>
                    <button type="button" className="action-btn-icon danger" title="Delete Roadmap" onClick={() => { setItemToDelete({ type: 'roadmap', id: item.id, title: item.title }); setIsDeleteOpen(true); }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Study Resources */}
      {activeTab === 'resources' && (
        <div className="company-table-card">
          {filteredResources.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No study resources uploaded yet.</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                    {resourceColumns.map(col => (
                      <th key={col.key} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                        {col.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredResources.map((row, idx) => (
                    <tr key={row.id || idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      {resourceColumns.map(col => (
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

      {/* Tab 3: Mock Tests */}
      {activeTab === 'tests' && (
        <div className="company-table-card">
          {filteredTests.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No mock tests configured yet.</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                    {testColumns.map(col => (
                      <th key={col.key} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                        {col.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredTests.map((row, idx) => (
                    <tr key={row.id || idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      {testColumns.map(col => (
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

      {/* Roadmap Modal */}
      {isRoadmapModalOpen && (
        <RoadmapModal
          isOpen={isRoadmapModalOpen}
          onClose={() => setIsRoadmapModalOpen(false)}
          onSubmit={handleSaveRoadmap}
          initialData={selectedRoadmap}
        />
      )}

      {/* Resource Modal */}
      {isResourceModalOpen && (
        <ResourceModal
          isOpen={isResourceModalOpen}
          onClose={() => setIsResourceModalOpen(false)}
          onSubmit={handleSaveResource}
          initialData={selectedResource}
        />
      )}

      {/* Mock Test Modal */}
      {isTestModalOpen && (
        <MockTestModal
          isOpen={isTestModalOpen}
          onClose={() => setIsTestModalOpen(false)}
          onSubmit={handleSaveTest}
          initialData={selectedTest}
        />
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteOpen && (
        <Modal
          isOpen={isDeleteOpen}
          onClose={() => setIsDeleteOpen(false)}
          title="Delete Learning Item"
          size="sm"
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsDeleteOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" leftIcon={<Trash2 size={16} />} onClick={handleConfirmDelete}>
                Delete
              </Button>
            </>
          }
        >
          <div style={{ padding: '0.5rem 0', color: 'var(--text-primary)', fontSize: '0.875rem' }}>
            Are you sure you want to delete <strong>{itemToDelete?.title}</strong>?
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Roadmaps;
