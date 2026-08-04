import React from 'react';
import { AlertTriangle, CheckCircle, Download, Lightbulb } from 'lucide-react';
import './SuggestionsPage.css';

// Mock data
const MOCK_MISSING_SKILLS = [
  'Docker',
  'AWS',
  'Kubernetes',
  'CI/CD',
  'System Design'
];

const MOCK_IMPROVEMENTS = [
  'Add a dedicated Projects section with measurable outcomes.',
  'Include quantifiable achievements for each role.',
  'Add links to your GitHub and LinkedIn profiles.',
  'Use action‑oriented language throughout the experience descriptions.',
  'Highlight leadership and team collaboration experiences.'
];

const SuggestionsPage = () => {
  const downloadReport = () => {
    const reportContent = `Missing Skills:\n${MOCK_MISSING_SKILLS.join('\n')}\n\nImprovement Suggestions:\n${MOCK_IMPROVEMENTS.join('\n')}`;
    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'readiness_suggestions.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="suggestions-page-container glass">
      <div className="suggestions-header">
        <h1><Lightbulb size={24} /> Suggestions &amp; Recommendations</h1>
        <p className="subtitle">Personalized recommendations to boost your ATS readiness and close skill gaps.</p>
      </div>

      {/* Missing Skills */}
      <section className="section">
        <h2 className="section-title"><AlertTriangle size={20} /> Missing Skills</h2>
        <div className="list">
          {MOCK_MISSING_SKILLS.map((skill) => (
            <div key={skill} className="list-item">
              <AlertTriangle className="icon" size={16} />
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Improvement Suggestions */}
      <section className="section">
        <h2 className="section-title"><CheckCircle size={20} /> Improvement Suggestions</h2>
        <div className="list">
          {MOCK_IMPROVEMENTS.map((tip, idx) => (
            <div key={idx} className="list-item">
              <CheckCircle className="icon" size={16} />
              {tip}
            </div>
          ))}
        </div>
      </section>

      {/* Download Report button */}
      <button className="download-btn" onClick={downloadReport}>
        <Download size={16} /> Download Report
      </button>
    </div>
  );
};

export default SuggestionsPage;
