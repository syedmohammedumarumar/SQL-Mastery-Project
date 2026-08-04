import React, { useState, useEffect } from 'react';
import { Upload, FileText, CheckCircle, AlertTriangle, RefreshCw, Check, Zap, Target, BookOpen } from 'lucide-react';
import './ResumeAnalysisPage.css';

const MOCK_KEYWORDS_FOUND = ['React', 'JavaScript', 'HTML5', 'CSS3', 'Git', 'REST APIs', 'Node.js', 'SQL', 'Agile'];
const MOCK_KEYWORDS_MISSING = ['Docker', 'AWS', 'System Design', 'CI/CD', 'Kubernetes', 'TypeScript', 'GraphQL'];

const MOCK_RECOMMENDATIONS = [
  { id: 1, text: 'Use more action-oriented verbs (e.g., "Optimized", "Architected", "Engineered") instead of passive verbs in your experience descriptions.' },
  { id: 2, text: 'Add a professional summary at the top highlight your target role and core strengths.' },
  { id: 3, text: 'Incorporate missing high-demand cloud/DevOps keywords like "Docker", "AWS", and "CI/CD" if you have experience with them.' },
  { id: 4, text: 'Quantify your accomplishments (e.g., "Improved latency by 20%" instead of just "Worked on latency optimization").' }
];

const SCAN_STEPS = [
  'Extracting resume metadata and structure...',
  'Evaluating document layout and style elements...',
  'Analyzing keyword density and relevance match...',
  'Running compatibility checks against top SDE job descriptions...',
  'Generating ATS score card and improvement tips...'
];

const ResumeAnalysisPage = () => {
  const [file, setFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [scanStepIndex, setScanStepIndex] = useState(0);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [targetRole, setTargetRole] = useState('Software Development Engineer (SDE)');

  // Drag and drop event handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === 'application/pdf') {
      processFile(droppedFile);
    } else {
      alert('Only PDF files are supported for resume analysis.');
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      processFile(selectedFile);
    }
  };

  const processFile = (selectedFile) => {
    setFile(selectedFile);
    startAnalysis();
  };

  // Simulates scanning and AI processing
  const startAnalysis = () => {
    setAnalyzing(true);
    setAnalysisResult(null);
    setScanStepIndex(0);
  };

  useEffect(() => {
    if (!analyzing) return;

    if (scanStepIndex < SCAN_STEPS.length) {
      const timer = setTimeout(() => {
        setScanStepIndex(scanStepIndex + 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Done analyzing, set mock result cards
      setAnalyzing(false);
      setAnalysisResult({
        atsScore: 78,
        rating: 'Good',
        keywordsFound: MOCK_KEYWORDS_FOUND,
        keywordsMissing: MOCK_KEYWORDS_MISSING,
        strengths: [
          'Excellent structural layout, readable by standard ATS parsers.',
          'Strong academic records section detailing CGPA and relevant coursework.',
          'Clean contact information area featuring professional email and phone.'
        ],
        gaps: [
          'Missing LinkedIn or GitHub profile hyperlinks.',
          'Lack of cloud infrastructure keywords (e.g. AWS, Docker).',
          'Soft skills match is weak. Needs more leadership and agile project management pointers.'
        ],
        recommendations: MOCK_RECOMMENDATIONS
      });
    }
  }, [analyzing, scanStepIndex]);

  const resetAnalysis = () => {
    setFile(null);
    setAnalysisResult(null);
    setScanStepIndex(0);
  };

  return (
    <div className="resume-analysis-container fade-in">
      <div className="analysis-header-section">
        <h1>
          <Target className="target-icon" size={24} />
          ATS Resume Analyzer
        </h1>
        <p className="subtitle">
          Upload your resume to get instant feedback on keyword density, layout scanability, and your ATS readiness score.
        </p>
      </div>

      {!file && !analyzing && (
        /* Step 1: Upload Interface */
        <div className="upload-view-card glass">
          <div className="role-selector-wrapper">
            <label htmlFor="target-role">Target Job Role Profile</label>
            <select
              id="target-role"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
            >
              <option value="Software Development Engineer (SDE)">Software Development Engineer (SDE)</option>
              <option value="Data Analyst / Data Engineer">Data Analyst / Data Engineer</option>
              <option value="Cloud support Engineer">Cloud Support Engineer</option>
              <option value="Product Manager Associate">Product Manager Associate</option>
            </select>
          </div>

          <div
            className={`dropzone ${isDragOver ? 'dragover' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="dropzone-content">
              <div className="upload-icon-circle">
                <Upload size={32} />
              </div>
              <h3>Drag and drop your resume here</h3>
              <p>Supports PDF format only (Max 5MB)</p>
              <span className="or-divider">or</span>
              <label htmlFor="file-upload" className="browse-files-btn">
                Browse Files
              </label>
              <input
                id="file-upload"
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </div>
          </div>
        </div>
      )}

      {analyzing && (
        /* Step 2: Analyzer Scanning Progress bar */
        <div className="scanner-view-card glass">
          <div className="scanner-animation-wrapper">
            <div className="resume-blueprint-card">
              <FileText size={48} className="blueprint-icon" />
              <div className="scanner-laser"></div>
            </div>
            <div className="scanning-steps-info">
              <h2>Analyzing Resume</h2>
              <p className="scanning-step-text">{SCAN_STEPS[scanStepIndex < SCAN_STEPS.length ? scanStepIndex : SCAN_STEPS.length - 1]}</p>
              <div className="progress-bar-track">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${((scanStepIndex) / SCAN_STEPS.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {analysisResult && (
        /* Step 3: Analysis Screen Dashboards */
        <div className="analysis-dashboard-layout">
          {/* Left panel: General stats */}
          <div className="dashboard-left-panel">
            <div className="ats-score-card glass">
              <h3>ATS Compatibility Score</h3>
              <div className="gauge-outer">
                <svg className="score-svg" viewBox="0 0 100 100">
                  <circle className="circle-bg" cx="50" cy="50" r="40" />
                  <circle
                    className="circle-fill"
                    cx="50"
                    cy="50"
                    r="40"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (251.2 * analysisResult.atsScore) / 100}
                  />
                </svg>
                <div className="score-text-overlay">
                  <span className="score-number">{analysisResult.atsScore}</span>
                  <span className="score-denominator">/100</span>
                </div>
              </div>
              <div className="rating-tag-wrapper">
                <span className="rating-label">Verdict:</span>
                <span className={`rating-value ${analysisResult.rating.toLowerCase()}`}>{analysisResult.rating}</span>
              </div>
              <p className="ats-summary-desc">
                Your resume matches 78% of the core competencies required for SDE profiles. Implementing the recommendations can help you reach a score above 85.
              </p>
              <button className="reupload-btn" onClick={resetAnalysis}>
                <RefreshCw size={16} /> Re-upload Resume
              </button>
            </div>

            {/* Keyword densities block */}
            <div className="keywords-analysis-card glass">
              <h3 className="card-sub-title"><Zap size={18} /> Keyword Densities</h3>
              <div className="keyword-section">
                <h4 className="kw-title found">Matched Keywords ({analysisResult.keywordsFound.length})</h4>
                <div className="keywords-tags-row">
                  {analysisResult.keywordsFound.map((kw) => (
                    <span key={kw} className="keyword-tag found">
                      <Check size={12} /> {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="keyword-section">
                <h4 className="kw-title missing">Missing Keywords ({analysisResult.keywordsMissing.length})</h4>
                <div className="keywords-tags-row">
                  {analysisResult.keywordsMissing.map((kw) => (
                    <span key={kw} className="keyword-tag missing">
                      + {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Strengths, Gaps and Recommendations */}
          <div className="dashboard-right-panel">
            {/* Strengths & Gaps */}
            <div className="evaluation-card glass">
              <div className="eval-half">
                <h3 className="section-heading strengths"><CheckCircle size={18} /> Key Strengths</h3>
                <ul className="eval-list bullet-check">
                  {analysisResult.strengths.map((str, idx) => (
                    <li key={idx}>
                      <span className="bullet-bullet check">✓</span>
                      <p>{str}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="eval-half">
                <h3 className="section-heading gaps"><AlertTriangle size={18} /> Identified Gaps</h3>
                <ul className="eval-list bullet-warning">
                  {analysisResult.gaps.map((gap, idx) => (
                    <li key={idx}>
                      <span className="bullet-bullet warning">⚠️</span>
                      <p>{gap}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actionable Recommendations */}
            <div className="recommendations-card glass">
              <h3 className="card-sub-title"><BookOpen size={18} /> ATS Optimization Strategy</h3>
              <div className="recommendations-list">
                {analysisResult.recommendations.map((rec) => (
                  <div key={rec.id} className="rec-item">
                    <span className="rec-bullet-icon">💡</span>
                    <div className="rec-text-content">
                      <p>{rec.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalysisPage;
