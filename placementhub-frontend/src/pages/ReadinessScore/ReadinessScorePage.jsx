import React, { useState, useEffect } from "react";
import {
  RefreshCw,
  BarChart2,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  Award,
  Target,
  Zap,
  BookOpen,
  Clock,
} from "lucide-react";
import CompanyTipModal from "../../components/CompanyTipModal/CompanyTipModal";
import "./ReadinessScorePage.css";

const MOCK_OVERVIEW = {
  score: 84,
  rating: "Very Good",
  percentile: 91,
  lastUpdated: "Today",
};

const MOCK_SKILLS = [
  { name: "Algorithms", percent: 78, trend: "+5" },
  { name: "System Design", percent: 65, trend: "+2" },
  { name: "Coding Speed", percent: 88, trend: "+8" },
  { name: "Communication", percent: 70, trend: "+3" },
  { name: "Problem Solving", percent: 82, trend: "+6" },
  { name: "Data Structures", percent: 75, trend: "+4" },
];

const MOCK_COMPANY_READINESS = [
  { company: "Google", score: 90, action: "Prepare System Design", color: "#4285F4" },
  { company: "Amazon", score: 85, action: "Review Coding Challenges", color: "#FF9900" },
  { company: "Microsoft", score: 78, action: "Brush up on Cloud", color: "#00A4EF" },
  { company: "Meta", score: 72, action: "Improve ML concepts", color: "#0866FF" },
  { company: "Apple", score: 68, action: "Focus on Swift & iOS", color: "#555555" },
  { company: "Netflix", score: 74, action: "Study Distributed Systems", color: "#E50914" },
];

const MOCK_RECENT_ACTIVITY = [
  { icon: BookOpen, text: "Completed 5 LeetCode problems", time: "2h ago" },
  { icon: Target, text: "Mock interview session done", time: "Yesterday" },
  { icon: Zap, text: "System Design chapter completed", time: "2 days ago" },
  { icon: Award, text: "Earned Algorithms badge", time: "3 days ago" },
];

const getScoreColor = (score) => {
  if (score >= 85) return "#22c55e";
  if (score >= 70) return "#f59e0b";
  return "#ef4444";
};

const getScoreLabel = (score) => {
  if (score >= 85) return "Excellent";
  if (score >= 70) return "Good";
  if (score >= 55) return "Average";
  return "Needs Work";
};

const ReadinessScorePage = () => {
  const [data, setData] = useState({
    overview: MOCK_OVERVIEW,
    skills: MOCK_SKILLS,
    companies: MOCK_COMPANY_READINESS,
    activity: MOCK_RECENT_ACTIVITY,
  });
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [animateScore, setAnimateScore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateScore(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const refreshData = () => {
    setRefreshing(true);
    setAnimateScore(false);
    setTimeout(() => {
      setData((prev) => ({ ...prev }));
      setAnimateScore(true);
      setRefreshing(false);
    }, 800);
  };

  const { overview, skills, companies, activity } = data;

  const radius = 54;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const offset = animateScore
    ? circumference - (overview.score / 100) * circumference
    : circumference;

  return (
    <div className="rsp-container">
      {/* Page Header */}
      <div className="rsp-header">
        <div className="rsp-header-left">
          <div className="rsp-header-icon">
            <TrendingUp size={22} />
          </div>
          <div>
            <h1 className="rsp-title">Readiness Score</h1>
            <p className="rsp-subtitle">Track your placement preparation progress</p>
          </div>
        </div>
        <button
          className={"rsp-refresh-btn" + (refreshing ? " spinning" : "")}
          onClick={refreshData}
          disabled={refreshing}
        >
          <RefreshCw size={16} />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Top Row */}
      <div className="rsp-top-row">
        {/* Score Gauge Card */}
        <div className="rsp-card rsp-score-card">
          <h2 className="rsp-card-title">Overall Score</h2>
          <div className="rsp-gauge-wrapper">
            <svg width="140" height="140" viewBox="0 0 140 140" className="rsp-gauge-svg">
              {/* Background ring */}
              <circle
                cx="70" cy="70" r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth={strokeWidth}
              />
              {/* Score ring */}
              <circle
                cx="70" cy="70" r={radius}
                fill="none"
                stroke="url(#scoreGradient)"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                transform="rotate(-90 70 70)"
                style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }}
              />
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#a78bfa" />
                </linearGradient>
              </defs>
              <text x="70" y="62" textAnchor="middle" className="rsp-gauge-score">
                {overview.score}
              </text>
              <text x="70" y="80" textAnchor="middle" className="rsp-gauge-label">
                out of 100
              </text>
            </svg>
          </div>
          <div className="rsp-rating-pill">{overview.rating}</div>
          <p className="rsp-score-desc">
            You are in the top <strong>{100 - overview.percentile + 1}%</strong> of candidates
          </p>
          <div className="rsp-meta">
            <Clock size={13} />
            <span>Updated {overview.lastUpdated}</span>
          </div>
        </div>

        {/* Stats Row */}
        <div className="rsp-stats-col">
          <div className="rsp-stat-card">
            <div className="rsp-stat-icon" style={{ background: "rgba(99,102,241,0.15)", color: "#818cf8" }}>
              <Award size={20} />
            </div>
            <div>
              <div className="rsp-stat-value">{overview.percentile}th</div>
              <div className="rsp-stat-label">Percentile Rank</div>
            </div>
          </div>
          <div className="rsp-stat-card">
            <div className="rsp-stat-icon" style={{ background: "rgba(34,197,94,0.15)", color: "#22c55e" }}>
              <CheckCircle size={20} />
            </div>
            <div>
              <div className="rsp-stat-value">12</div>
              <div className="rsp-stat-label">Skills Assessed</div>
            </div>
          </div>
          <div className="rsp-stat-card">
            <div className="rsp-stat-icon" style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b" }}>
              <Zap size={20} />
            </div>
            <div>
              <div className="rsp-stat-value">+5.2%</div>
              <div className="rsp-stat-label">This Week</div>
            </div>
          </div>
          <div className="rsp-stat-card">
            <div className="rsp-stat-icon" style={{ background: "rgba(236,72,153,0.15)", color: "#ec4899" }}>
              <Target size={20} />
            </div>
            <div>
              <div className="rsp-stat-value">6</div>
              <div className="rsp-stat-label">Companies Ready</div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="rsp-activity-card">
            <h3 className="rsp-activity-title">Recent Activity</h3>
            <ul className="rsp-activity-list">
              {activity.map((item, i) => {
                const Icon = item.icon;
                return (
                  <li key={i} className="rsp-activity-item">
                    <div className="rsp-activity-icon">
                      <Icon size={14} />
                    </div>
                    <div className="rsp-activity-text">
                      <span>{item.text}</span>
                      <span className="rsp-activity-time">{item.time}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Skill Breakdown */}
      <div className="rsp-card">
        <div className="rsp-section-header">
          <BarChart2 size={18} className="rsp-section-icon" />
          <h2 className="rsp-card-title">Skill Breakdown</h2>
        </div>
        <div className="rsp-skills-grid">
          {skills.map((skill) => (
            <div key={skill.name} className="rsp-skill-row">
              <div className="rsp-skill-meta">
                <span className="rsp-skill-name">{skill.name}</span>
                <div className="rsp-skill-right">
                  <span className="rsp-skill-trend">{skill.trend}%</span>
                  <span className="rsp-skill-pct">{skill.percent}%</span>
                </div>
              </div>
              <div className="rsp-skill-track">
                <div
                  className="rsp-skill-fill"
                  style={{
                    width: animateScore ? skill.percent + "%" : "0%",
                    background: "linear-gradient(90deg, #6366f1, #a78bfa)",
                    transition: "width 1s cubic-bezier(0.4,0,0.2,1)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Company Readiness */}
      <div className="rsp-card">
        <div className="rsp-section-header">
          <CheckCircle size={18} className="rsp-section-icon" />
          <h2 className="rsp-card-title">Company-wise Readiness</h2>
        </div>
        <div className="rsp-company-grid">
          {companies.map((c) => (
            <div key={c.company} className="rsp-company-card">
              <div className="rsp-company-top">
                <div
                  className="rsp-company-logo"
                  style={{ background: c.color + "22", color: c.color }}
                >
                  {c.company[0]}
                </div>
                <h3 className="rsp-company-name">{c.company}</h3>
              </div>

              <div className="rsp-company-score-row">
                <span
                  className="rsp-company-score-val"
                  style={{ color: getScoreColor(c.score) }}
                >
                  {c.score}%
                </span>
                <span
                  className="rsp-company-label"
                  style={{
                    background: getScoreColor(c.score) + "22",
                    color: getScoreColor(c.score),
                  }}
                >
                  {getScoreLabel(c.score)}
                </span>
              </div>

              <div className="rsp-company-track">
                <div
                  className="rsp-company-fill"
                  style={{
                    width: animateScore ? c.score + "%" : "0%",
                    background: "linear-gradient(90deg, " + c.color + "99, " + c.color + ")",
                    transition: "width 1s cubic-bezier(0.4,0,0.2,1)",
                  }}
                />
              </div>

              <p className="rsp-company-action">
                <Zap size={12} /> {c.action}
              </p>

              <button
                className="rsp-view-tips-btn"
                onClick={() => setSelectedCompany(c)}
              >
                <ArrowRight size={14} />
                View Tips
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedCompany && (
        <CompanyTipModal
          company={selectedCompany}
          onClose={() => setSelectedCompany(null)}
        />
      )}
    </div>
  );
};

export default ReadinessScorePage;
