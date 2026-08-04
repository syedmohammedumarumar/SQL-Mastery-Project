import React, { useState } from 'react';
import {
  Sparkles, FileText, CheckCircle2, AlertCircle, RefreshCw,
  Award, FileCheck, Layers, Lightbulb
} from 'lucide-react';
import { Button } from '../../../components';
import './ResumeEvaluator.css';

export const ResumeEvaluator = () => {
  const [resumeText, setResumeText] = useState(
    `Aarav Sharma | Software Engineer | 1PH22CS001 | aarav.sharma@placementhub.edu\n\nSKILLS:\nJava, Python, Data Structures & Algorithms, React.js, Node.js, System Design, SQL, Docker, AWS.\n\nPROJECTS:\n1. PlacementHub Portal - Full stack placement management web application built using React and Spring Boot. Implemented JWT authentication and REST APIs.\n2. AI Resume Screener - Built NLP resume parser in Python to extract technical skills and calculate ATS score.`
  );

  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState({
    overallScore: 92,
    atsMatch: 90,
    formatting: 95,
    actionVerbs: 91,
    feedback: [
      'Strong ATS compatibility: Includes top tech keywords (Java, React, System Design, Spring Boot).',
      'Quantifiable impact detected: Clear project descriptions with stack mentions.',
      'Suggestion: Add metrics/numbers to project outcomes (e.g. "Improved query performance by 40%").'
    ]
  });

  const handleAnalyze = () => {
    if (!resumeText.trim()) return;
    setAnalyzing(true);
    setTimeout(() => {
      // Generate realistic score based on text length & keywords
      const hasJava = resumeText.toLowerCase().includes('java');
      const hasReact = resumeText.toLowerCase().includes('react');
      const hasSql = resumeText.toLowerCase().includes('sql');
      let score = 75;
      if (hasJava) score += 7;
      if (hasReact) score += 8;
      if (hasSql) score += 5;
      score = Math.min(score, 98);

      setResult({
        overallScore: score,
        atsMatch: score - 2,
        formatting: score + 3 > 100 ? 98 : score + 3,
        actionVerbs: score - 1,
        feedback: [
          `ATS Match Score: ${score - 2}% matching tier-1 company keywords.`,
          'Formatting & Structure: Professional section hierarchy detected.',
          'Action Verbs: Clear technical action words present (built, implemented, designed).'
        ]
      });
      setAnalyzing(false);
    }, 700);
  };

  return (
    <div className="evaluator-container animate-fade-in">
      <div className="evaluator-grid">
        {/* Input Card */}
        <div className="evaluator-input-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
            <FileText size={18} style={{ color: 'var(--primary)' }} />
            Paste Student Resume Text / Profile
          </div>

          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            rows={12}
            placeholder="Paste student resume text, summary, projects, and skills here..."
            style={{
              width: '100%',
              padding: '0.875rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.8125rem',
              outline: 'none',
              resize: 'vertical'
            }}
          />

          <Button
            variant="primary"
            isLoading={analyzing}
            loadingText="Evaluating Resume ATS Score..."
            leftIcon={<Sparkles size={16} />}
            onClick={handleAnalyze}
          >
            Run AI ATS Resume Analysis
          </Button>
        </div>

        {/* Result Card */}
        <div className="evaluator-result-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileCheck size={18} style={{ color: 'var(--success)' }} />
              ATS Resume Audit Results
            </div>
            <span className="drive-badge badge-active">Analysis Complete</span>
          </div>

          {/* Gauge Circle */}
          <div className="score-gauge-circle" style={{ '--score-pct': result.overallScore }}>
            <div className="score-gauge-inner">
              <div className="score-val-text">{result.overallScore}</div>
              <div className="score-val-lbl">ATS Score</div>
            </div>
          </div>

          {/* Breakdown Progress Bars */}
          <div className="score-breakdown-bars">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.2rem' }}>
                <span>Company Keyword Match</span>
                <span style={{ color: 'var(--primary)' }}>{result.atsMatch}%</span>
              </div>
              <div className="bar-chart-track">
                <div className="bar-chart-fill" style={{ width: `${result.atsMatch}%`, backgroundColor: 'var(--primary)' }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.2rem' }}>
                <span>Structure & Formatting</span>
                <span style={{ color: 'var(--success)' }}>{result.formatting}%</span>
              </div>
              <div className="bar-chart-track">
                <div className="bar-chart-fill" style={{ width: `${result.formatting}%`, backgroundColor: 'var(--success)' }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.2rem' }}>
                <span>Impact Verbs & Metrics</span>
                <span style={{ color: '#6366f1' }}>{result.actionVerbs}%</span>
              </div>
              <div className="bar-chart-track">
                <div className="bar-chart-fill" style={{ width: `${result.actionVerbs}%`, backgroundColor: '#6366f1' }} />
              </div>
            </div>
          </div>

          {/* Feedback Notes */}
          <div style={{ padding: '0.875rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Lightbulb size={15} style={{ color: '#f59e0b' }} /> AI Recommendations:
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
              {result.feedback.map((note, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.35rem' }}>
                  <CheckCircle2 size={13} style={{ color: 'var(--success)', marginTop: '0.15rem', flexShrink: 0 }} />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeEvaluator;
