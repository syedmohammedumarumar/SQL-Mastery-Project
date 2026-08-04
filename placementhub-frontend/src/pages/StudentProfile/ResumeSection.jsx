import React, { useContext, useState } from 'react';
import { ProfileContext } from '../../context/ProfileContext';
import ResumeUpload from '../../components/ResumeUpload/ResumeUpload';
import ResumePreview from '../../components/ResumePreview/ResumePreview';
import './ResumeSection.css';

const ResumeSection = () => {
  const { profile, updateProfile } = useContext(ProfileContext);
  const [showUpload, setShowUpload] = useState(!profile.resume);

  const handleSave = (base64) => {
    updateProfile({ resume: base64 });
    setShowUpload(false);
  };

  const handleReplace = () => setShowUpload(true);

  return (
    <section className="resume-section">
      <h2>Resume</h2>
      {showUpload ? (
        <ResumeUpload onSave={handleSave} />
      ) : (
        <>
          <ResumePreview base64={profile.resume} />
          <button className="replace-btn" onClick={handleReplace}>Replace Resume</button>
        </>
      )}
    </section>
  );
};

export default ResumeSection;
