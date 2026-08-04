import React, { useContext, useState } from 'react';
import ProfileCard from '../../components/ProfileCard/ProfileCard';
import SkillEditor from '../../components/SkillEditor/SkillEditor';
import EditProfileModal from '../../components/EditProfileModal/EditProfileModal';
import ResumeSection from './ResumeSection';
import { ProfileContext } from '../../context/ProfileContext';
import './StudentProfile.css';

const StudentProfile = () => {
  const { profile, updateProfile } = useContext(ProfileContext);
  const [isEditOpen, setEditOpen] = useState(false);

  const handleSave = (updated) => {
    updateProfile(updated);
    setEditOpen(false);
  };

  return (
    <div className="student-profile container">
      <ProfileCard profile={profile} onEdit={() => setEditOpen(true)} />
      <SkillEditor skills={profile.skills} onChange={(skills) => updateProfile({ ...profile, skills })} />
      <ResumeSection />
      {isEditOpen && (
        <EditProfileModal
          profile={profile}
          onClose={() => setEditOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default StudentProfile;
