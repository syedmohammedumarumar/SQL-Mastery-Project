import React, { useState } from 'react';
import './ResumeUpload.css';

const MAX_SIZE_MB = 5;

const ResumeUpload = ({ onSave }) => {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file.');
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File size must be ≤ ${MAX_SIZE_MB} MB.`);
      return;
    }
    setError('');
    setLoading(true);
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result.split(',')[1]; // strip data: prefix
      onSave(base64);
      setLoading(false);
    };
    reader.onerror = () => {
      setError('Failed to read file.');
      setLoading(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="resume-upload glass">
      <h3>Upload Resume (PDF)</h3>
      <input type="file" accept="application/pdf" onChange={handleFile} disabled={loading} />
      {loading && <p className="loading">Processing...</p>}
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default ResumeUpload;
