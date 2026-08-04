import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Map, Building2, Compass, CheckCircle, BookOpen, BarChart3, Award } from 'lucide-react';
import roadmapService from '../../services/roadmapService';
import BeginnerRoadmap from './BeginnerRoadmap';
import CompanyRoadmap from './CompanyRoadmap';
import ResourcesView from './ResourcesView';
import ProgressTrackerView from './ProgressTrackerView';
import MockTestView from './MockTestView';
import './RoadmapsPage.css';

const RoadmapsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Determine active tab based on URL path or default to 'beginner'
  const getTabFromPath = (path) => {
    if (path.includes('/roadmaps/company')) return 'company';
    if (path.includes('/roadmaps/resources')) return 'resources';
    if (path.includes('/roadmaps/progress')) return 'progress';
    if (path.includes('/roadmaps/mocktests')) return 'mocktests';
    return 'beginner';
  };

  const [activeTab, setActiveTab] = useState(getTabFromPath(location.pathname));
  const [milestones, setMilestones] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [completedSteps, setCompletedSteps] = useState({});
  const [progressStats, setProgressStats] = useState({ completedCount: 0, total: 0, percentage: 0 });

  useEffect(() => {
    setActiveTab(getTabFromPath(location.pathname));
  }, [location.pathname]);

  useEffect(() => {
    const fetchData = async () => {
      const beginnerData = await roadmapService.getBeginnerRoadmap();
      const companyData = await roadmapService.getCompanyRoadmaps();
      const savedSteps = roadmapService.getCompletedSteps();
      const stats = roadmapService.getOverallProgress();

      setMilestones(beginnerData);
      setCompanies(companyData);
      setCompletedSteps(savedSteps);
      setProgressStats(stats);
    };

    fetchData();
  }, []);

  const handleToggleStep = (stepId) => {
    const updated = roadmapService.toggleStepCompletion(stepId);
    setCompletedSteps(updated);
    setProgressStats(roadmapService.getOverallProgress());
  };

  const handleTabChange = (tabKey) => {
    setActiveTab(tabKey);
    navigate(`/roadmaps/${tabKey}`);
  };

  return (
    <div className="roadmaps-container fade-in">
      {/* Header Section */}
      <div className="roadmaps-header">
        <div className="roadmaps-header-top">
          <div className="roadmaps-title-group">
            <h1>
              <Compass size={30} style={{ color: '#38bdf8' }} />
              Placement Preparation & Roadmaps Hub
            </h1>
            <p>
              Complete learning paths, company tracks, downloadable study notes, progress tracking, and mock tests designed to get you placement ready.
            </p>
          </div>

          {/* Progress Card */}
          <div className="overall-progress-card">
            <div className="progress-info">
              <span className="progress-label">
                <CheckCircle size={16} color="#38bdf8" />
                Readiness Index
              </span>
              <span className="progress-percentage">{progressStats.percentage}%</span>
            </div>

            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressStats.percentage}%` }} />
            </div>

            <div className="progress-subtext">
              {progressStats.completedCount} of {progressStats.total} topics completed
            </div>
          </div>
        </div>

        {/* Tab Navigation Bar */}
        <div className="roadmaps-tabs-wrapper">
          <button
            className={`roadmap-tab-btn ${activeTab === 'beginner' ? 'active' : ''}`}
            onClick={() => handleTabChange('beginner')}
          >
            <Map size={18} />
            Beginner Roadmap
          </button>

          <button
            className={`roadmap-tab-btn ${activeTab === 'company' ? 'active' : ''}`}
            onClick={() => handleTabChange('company')}
          >
            <Building2 size={18} />
            Company Tracks
          </button>

          <button
            className={`roadmap-tab-btn ${activeTab === 'resources' ? 'active' : ''}`}
            onClick={() => handleTabChange('resources')}
          >
            <BookOpen size={18} />
            Resources Library
          </button>

          <button
            className={`roadmap-tab-btn ${activeTab === 'progress' ? 'active' : ''}`}
            onClick={() => handleTabChange('progress')}
          >
            <BarChart3 size={18} />
            Progress Analytics
          </button>

          <button
            className={`roadmap-tab-btn ${activeTab === 'mocktests' ? 'active' : ''}`}
            onClick={() => handleTabChange('mocktests')}
          >
            <Award size={18} />
            Mock Tests Portal
          </button>
        </div>
      </div>

      {/* Render Active View */}
      {activeTab === 'beginner' && (
        <BeginnerRoadmap
          milestones={milestones}
          completedSteps={completedSteps}
          onToggleStep={handleToggleStep}
        />
      )}

      {activeTab === 'company' && <CompanyRoadmap companies={companies} />}

      {activeTab === 'resources' && <ResourcesView />}

      {activeTab === 'progress' && <ProgressTrackerView />}

      {activeTab === 'mocktests' && <MockTestView />}
    </div>
  );
};

export default RoadmapsPage;
