import React, { useState, useEffect } from 'react';
import interviewService from '../../services/interviewService';
import ExperienceCard from '../../components/ExperienceCard/ExperienceCard';
import ExperienceDetailsModal from '../../components/ExperienceDetailsModal/ExperienceDetailsModal';
import ShareExperienceModal from '../../components/ShareExperienceModal/ShareExperienceModal';
import SearchBar from '../../components/SearchBar/SearchBar';
import EmptyState from '../../components/EmptyState/EmptyState';
import { Sparkles, HelpCircle, PlusCircle } from 'lucide-react';
import './ExperiencesPage.css';

const ExperiencesPage = () => {
  const [experiences, setExperiences] = useState([]);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    company: 'All',
    verdict: 'All',
    difficulty: 'All'
  });

  const fetchExperiences = async () => {
    setLoading(true);
    try {
      const data = await interviewService.getExperiences(filters);
      setExperiences(data);
    } catch (err) {
      console.error('Failed to fetch experiences:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, [filters]);

  const handleSearch = (query) => {
    setFilters((prev) => ({ ...prev, search: query }));
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateExperience = async (formData) => {
    await interviewService.createExperience(formData);
    fetchExperiences();
  };

  const companiesList = ['All', 'Google', 'Microsoft', 'Amazon', 'TCS'];

  return (
    <div className="experiences-page-container fade-in">
      <div className="experiences-header-section" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1>
            <Sparkles className="sparkle-icon" size={24} />
            Interview Experiences
          </h1>
          <p className="subtitle">
            Real interview journeys shared by students. Learn about rounds, challenges, and tips to ace your target company.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsShareModalOpen(true)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.65rem 1.25rem',
            borderRadius: '10px',
            border: 'none',
            background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
            color: '#ffffff',
            fontWeight: 600,
            fontSize: '0.875rem',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(99, 102, 241, 0.35)',
            transition: 'transform 0.15s, box-shadow 0.15s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <PlusCircle size={18} />
          Share Experience
        </button>
      </div>

      <div className="filters-bar glass">
        <SearchBar
          placeholder="Search by student, company, role..."
          value={filters.search}
          onSearch={handleSearch}
          className="experiences-search"
        />

        <div className="select-filters">
          <div className="filter-group">
            <label htmlFor="company">Company</label>
            <select
              id="company"
              name="company"
              value={filters.company}
              onChange={handleFilterChange}
            >
              {companiesList.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="verdict">Verdict</label>
            <select
              id="verdict"
              name="verdict"
              value={filters.verdict}
              onChange={handleFilterChange}
            >
              <option value="All">All Statuses</option>
              <option value="Offered">Offered</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="difficulty">Difficulty</label>
            <select
              id="difficulty"
              name="difficulty"
              value={filters.difficulty}
              onChange={handleFilterChange}
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading experiences...</p>
        </div>
      ) : experiences.length === 0 ? (
        <EmptyState
          icon={<HelpCircle size={48} />}
          title="No Experiences Found"
          description="Try broadening your search term or selecting different filters."
        />
      ) : (
        <div className="experiences-grid">
          {experiences.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} onViewDetails={setSelectedExperience} />
          ))}
        </div>
      )}

      {selectedExperience && (
        <ExperienceDetailsModal
          experience={selectedExperience}
          onClose={() => setSelectedExperience(null)}
        />
      )}

      {isShareModalOpen && (
        <ShareExperienceModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          onSubmit={handleCreateExperience}
        />
      )}
    </div>
  );
};

export default ExperiencesPage;
