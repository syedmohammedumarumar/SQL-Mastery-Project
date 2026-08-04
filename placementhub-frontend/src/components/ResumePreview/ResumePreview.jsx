import React from 'react';
import './ResumePreview.css';

const ResumePreview = ({ base64 }) => {
  if (!base64) return null;
  return (
    <div className="resume-preview glass">
      <h3>Resume Preview</h3>
      <iframe
        title="Resume Preview"
        src={`data:application/pdf;base64,${base64}`}
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  );
};

export default ResumePreview;
