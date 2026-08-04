import React, { useState, useEffect } from 'react';
import { Search, FileText, Video, BookOpen, HelpCircle, Star, Download, ExternalLink } from 'lucide-react';
import roadmapService from '../../services/roadmapService';
import './ResourcesView.css';

const ResourcesView = () => {
  const [resources, setResources] = useState([]);
  const [selectedType, setSelectedType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchResources = async () => {
      const data = await roadmapService.getResources();
      setResources(data);
    };
    fetchResources();
  }, []);

  const filteredResources = resources.filter((res) => {
    const matchesType = selectedType === 'All' || res.type === selectedType || (selectedType === 'Practice Questions' && res.type === 'Practice Questions');
    const matchesQuery = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || res.description.toLowerCase().includes(searchQuery.toLowerCase()) || res.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesQuery;
  });

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Notes':
        return <FileText size={14} />;
      case 'PDFs':
        return <Download size={14} />;
      case 'Videos':
        return <Video size={14} />;
      case 'Practice Questions':
        return <HelpCircle size={14} />;
      default:
        return <BookOpen size={14} />;
    }
  };

  return (
    <div className="resources-container fade-in">
      {/* Controls & Search Bar */}
      <div className="resources-controls-bar">
        <div className="resources-type-tabs">
          {['All', 'Notes', 'PDFs', 'Videos', 'Practice Questions'].map((type) => (
            <button
              key={type}
              className={`res-type-btn ${selectedType === type ? 'active' : ''}`}
              onClick={() => setSelectedType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="resources-search-box">
          <Search size={16} color="#94a3b8" />
          <input
            type="text"
            placeholder="Search notes, PDFs, topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Resources Cards Grid */}
      <div className="resources-grid">
        {filteredResources.map((res) => (
          <div key={res.id} className="resource-card">
            <div>
              <div className="res-card-header">
                <span className={`res-type-badge ${res.type.startsWith('Practice') ? 'Practice' : res.type}`}>
                  {getTypeIcon(res.type)}
                  {res.type}
                </span>
                <span className="res-rating">
                  <Star size={12} fill="#f59e0b" color="#f59e0b" />
                  {res.rating}
                </span>
              </div>

              <h3 className="res-card-title">{res.title}</h3>
              <p className="res-card-desc">{res.description}</p>
            </div>

            <div className="res-card-footer">
              <span className="res-meta-info">
                {res.fileSize || res.duration || `${res.questionCount} Questions`} • {res.category}
              </span>
              <a
                href={res.link}
                target="_blank"
                rel="noopener noreferrer"
                className="res-action-btn"
              >
                Access
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResourcesView;
