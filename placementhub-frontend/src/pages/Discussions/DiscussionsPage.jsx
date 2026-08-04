import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, MessageSquare, ThumbsUp, ArrowRight, Plus, 
  Sparkles, Filter, AlertCircle 
} from 'lucide-react';
import './DiscussionsPage.css';

// Seed initial data if localStorage is empty
const MOCK_DISCUSSIONS = [
  {
    id: 1,
    title: "How to optimize resume for ATS scanner for tier 1 companies?",
    body: "I am applying for Frontend Developer roles at Google and Microsoft. What key sections or keywords should I prioritize to clear the ATS? Should I highlight React, Redux, Webpack, or focus more on system design and business impact?",
    author: "rahul_sharma",
    postedAt: "2026-07-20",
    upvotes: 24,
    commentsCount: 5,
    tags: ["Resume", "ATS", "Technical"]
  },
  {
    id: 2,
    title: "What are the most asked System Design topics for Meta E5 interviews?",
    body: "I have my Meta system design loop coming up in 2 weeks. Should I focus more on distributed caches, rate limiters, or feed generation architecture? How deep do they expect me to go into database replication topologies?",
    author: "priya_gopal",
    postedAt: "2026-07-19",
    upvotes: 18,
    commentsCount: 2,
    tags: ["System Design", "Meta", "Interview Prep"]
  },
  {
    id: 3,
    title: "Is LeetCode enough for clearing Amazon SDE-1 coding rounds?",
    body: "I have solved around 150 medium and 30 hard problems on Leetcode. Should I also practice on GeeksforGeeks or focus entirely on company-specific tagged questions? Any advice on behavioral (LP) prep is also welcome!",
    author: "siddharth_v",
    postedAt: "2026-07-18",
    upvotes: 32,
    commentsCount: 7,
    tags: ["Technical", "Amazon", "LeetCode"]
  },
  {
    id: 4,
    title: "Google SDE Intern interview experience - Summer 2026",
    body: "Just finished my final round yesterday. The first round was heavily focused on graph traversal (DFS/BFS) with some trick edge cases. The second round was a grid-based dynamic programming problem. Sharing my detailed experience here...",
    author: "sneha_rao",
    postedAt: "2026-07-17",
    upvotes: 45,
    commentsCount: 12,
    tags: ["Google", "Interview Prep", "Technical"]
  },
  {
    id: 5,
    title: "Tips for handling the behavioral round at Microsoft",
    body: "Microsoft's behavioral questions heavily focus on growth mindset. Be prepared to talk about a time you failed, how you handled ambiguity, or conflict within a group. Use the STAR method to structure your answers!",
    author: "amit_patel",
    postedAt: "2026-07-15",
    upvotes: 14,
    commentsCount: 4,
    tags: ["HR Round", "Interview Prep"]
  }
];

const loadQuestions = () => {
  try {
    const data = localStorage.getItem('questions');
    if (!data) {
      localStorage.setItem('questions', JSON.stringify(MOCK_DISCUSSIONS));
      return MOCK_DISCUSSIONS;
    }
    const parsed = JSON.parse(data);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem('questions', JSON.stringify(MOCK_DISCUSSIONS));
      return MOCK_DISCUSSIONS;
    }
    // Filter out nulls, undefineds, or non-objects
    const clean = parsed.filter(item => item && typeof item === 'object' && item.id);
    if (clean.length === 0) {
      localStorage.setItem('questions', JSON.stringify(MOCK_DISCUSSIONS));
      return MOCK_DISCUSSIONS;
    }
    return clean;
  } catch (error) {
    console.error("Failed to parse questions, resetting:", error);
    localStorage.setItem('questions', JSON.stringify(MOCK_DISCUSSIONS));
    return MOCK_DISCUSSIONS;
  }
};

const saveQuestions = (questions) => {
  localStorage.setItem('questions', JSON.stringify(questions));
};

const DiscussionsPage = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [selectedTab, setSelectedTab] = useState('all'); // 'all' or 'mine'

  useEffect(() => {
    setQuestions(loadQuestions());
  }, []);

  const handleUpvote = (id, e) => {
    e.stopPropagation(); // Avoid navigating to details
    const updated = questions.map((q) =>
      q.id === id ? { ...q, upvotes: (q.upvotes || 0) + 1 } : q
    );
    setQuestions(updated);
    saveQuestions(updated);
  };

  const allTags = ['All', 'Technical', 'System Design', 'Resume', 'Interview Prep', 'HR Round', 'Google', 'Amazon', 'Meta', 'LeetCode'];

  // Filter logic
  const filteredQuestions = questions.filter((q) => {
    // Tab filter
    if (selectedTab === 'mine' && q.author !== 'Current User') {
      return false;
    }
    // Tag filter
    if (selectedTag !== 'All' && !q.tags?.includes(selectedTag)) {
      return false;
    }
    // Search query filter
    const matchesSearch = 
      (q.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (q.body || '').toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  });

  // Stats calculation
  const totalQuestions = questions.length;
  const totalUpvotes = questions.reduce((sum, q) => sum + (q.upvotes || 0), 0);
  const activeThreads = questions.filter(q => (q.upvotes || 0) > 20).length;

  return (
    <div className="discussions-page fade-in">
      {/* Header section */}
      <div className="disc-header">
        <div className="disc-header-left">
          <div className="disc-header-icon">
            <MessageSquare size={22} />
          </div>
          <div>
            <h1 className="disc-title">Community Discussions</h1>
            <p className="disc-subtitle">Ask questions, share interview experiences, and prepare together</p>
          </div>
        </div>
        <Link to="/ask-question" className="ask-btn">
          <Plus size={18} /> Ask a Question
        </Link>
      </div>

      {/* Stats widgets */}
      <div className="disc-stats-row">
        <div className="disc-stat-card glass">
          <div className="disc-stat-icon-wrapper blue">
            <MessageSquare size={20} />
          </div>
          <div>
            <div className="disc-stat-value">{totalQuestions}</div>
            <div className="disc-stat-label">Total Discussions</div>
          </div>
        </div>
        <div className="disc-stat-card glass">
          <div className="disc-stat-icon-wrapper amber">
            <ThumbsUp size={20} />
          </div>
          <div>
            <div className="disc-stat-value">{totalUpvotes}</div>
            <div className="disc-stat-label">Community Upvotes</div>
          </div>
        </div>
        <div className="disc-stat-card glass">
          <div className="disc-stat-icon-wrapper green">
            <Sparkles size={20} />
          </div>
          <div>
            <div className="disc-stat-value">{activeThreads}</div>
            <div className="disc-stat-label">Trending Topics</div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="disc-main-layout">
        {/* Left Side: Filter & Tags */}
        <div className="disc-sidebar">
          <div className="disc-sidebar-card glass">
            <h3 className="sidebar-section-title">
              <Filter size={14} /> Categories
            </h3>
            <div className="tag-list">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  className={`tag-filter-btn ${selectedTag === tag ? 'active' : ''}`}
                  onClick={() => setSelectedTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Discussions List & Search */}
        <div className="disc-content">
          {/* Controls Bar */}
          <div className="disc-controls-card glass">
            {/* Search Input */}
            <div className="search-bar">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search questions, companies, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Tabs */}
            <div className="disc-tabs">
              <button
                className={`disc-tab ${selectedTab === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedTab('all')}
              >
                All Discussions
              </button>
              <button
                className={`disc-tab ${selectedTab === 'mine' ? 'active' : ''}`}
                onClick={() => setSelectedTab('mine')}
              >
                My Questions
              </button>
            </div>
          </div>

          {/* List items */}
          <div className="questions-feed">
            {filteredQuestions.length === 0 ? (
              <div className="empty-feed-card glass">
                <AlertCircle size={40} className="empty-icon" />
                <h3>No Discussions Found</h3>
                <p>Try refining your search query or selecting a different category filter.</p>
                {selectedTab === 'mine' && (
                  <Link to="/ask-question" className="ask-btn" style={{ marginTop: '1rem', display: 'inline-flex' }}>
                    <Plus size={16} /> Ask Your First Question
                  </Link>
                )}
              </div>
            ) : (
              filteredQuestions.map((q) => (
                <div 
                  key={q.id} 
                  className="question-card-item glass"
                  onClick={() => navigate(`/questions/${q.id}`)}
                >
                  <div className="question-card-body">
                    <h2 className="question-card-title">{q.title}</h2>
                    <p className="question-card-snippet">
                      {q.body && q.body.length > 180 ? `${q.body.substring(0, 180)}...` : (q.body || '')}
                    </p>
                    <div className="question-card-tags">
                      {q.tags?.map((t) => (
                        <span key={t} className="card-tag">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="question-card-footer">
                    <div className="question-card-meta">
                      <span className="author-badge">@{q.author}</span>
                      <span className="meta-divider">•</span>
                      <span className="post-date">{q.postedAt}</span>
                    </div>

                    <div className="question-card-actions">
                      <button 
                        className="feed-upvote-btn"
                        onClick={(e) => handleUpvote(q.id, e)}
                      >
                        <ThumbsUp size={14} />
                        <span>{q.upvotes || 0}</span>
                      </button>
                      <div className="feed-comment-badge">
                        <MessageSquare size={14} />
                        <span>{q.commentsCount || 0}</span>
                      </div>
                      <span className="read-more-btn">
                        Details <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscussionsPage;
