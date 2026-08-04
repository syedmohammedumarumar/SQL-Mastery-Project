import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Plus, X, GraduationCap, BookOpen, Building2, User, CheckCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNotification } from '../../hooks/useNotification';
import profileService from '../../services/profileService';
import Button from '../../components/Button/Button';
import './ProfileSetupPage.css';

const POPULAR_SKILLS = [
  'React', 'Python', 'Java', 'JavaScript', 'Node.js',
  'SQL', 'C++', 'Data Structures', 'Algorithms', 'Docker',
  'TypeScript', 'MongoDB', 'Machine Learning', 'Git', 'Linux'
];

const BRANCH_OPTIONS = [
  'Computer Science & Engineering',
  'Information Technology',
  'Electronics & Communication Engineering',
  'Electrical & Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Chemical Engineering',
  'Biotechnology',
  'Other'
];

const currentYear = new Date().getFullYear();
const YEAR_OPTIONS = Array.from({ length: 7 }, (_, i) => String(currentYear + i - 1));

const ProfileSetupPage = () => {
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const navigate = useNavigate();

  const [college, setCollege]         = useState('');
  const [branch, setBranch]           = useState('');
  const [gradYear, setGradYear]       = useState('');
  const [skills, setSkills]           = useState([]);
  const [skillInput, setSkillInput]   = useState('');
  const [avatar, setAvatar]           = useState('');
  const [isSaving, setIsSaving]       = useState(false);
  const [errors, setErrors]           = useState({});

  // Load any previously saved profile
  useEffect(() => {
    profileService.getProfile().then((data) => {
      if (data) {
        setCollege(data.college  || '');
        setBranch(data.branch    || '');
        setGradYear(data.gradYear || '');
        setSkills(Array.isArray(data.skills) ? data.skills : []);
        setAvatar(data.avatar    || '');
      }
    });
  }, []);

  // Avatar handler
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      addNotification('Image must be under 2MB', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => setAvatar(reader.result);
    reader.readAsDataURL(file);
  };

  // Skill handlers
  const addSkill = useCallback((skill) => {
    const s = skill.trim();
    if (s && !skills.includes(s)) {
      setSkills(prev => [...prev, s]);
    }
    setSkillInput('');
  }, [skills]);

  const removeSkill = (s) => setSkills(prev => prev.filter(x => x !== s));

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addSkill(skillInput); }
  };

  // Validation
  const validate = () => {
    const e = {};
    if (!college.trim()) e.college  = 'College name is required';
    if (!branch)         e.branch   = 'Branch is required';
    if (!gradYear)       e.gradYear = 'Graduation year is required';
    if (skills.length === 0) e.skills = 'Add at least one skill';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) { addNotification('Please fill all required fields.', 'error'); return; }

    setIsSaving(true);
    try {
      await profileService.updateProfile({
        name:     user?.name  || 'Demo Student',
        email:    user?.email || 'student@college.edu',
        college, branch, gradYear, skills, avatar
      });
      addNotification('Profile saved successfully! 🎉', 'success');
      navigate('/dashboard');
    } catch {
      addNotification('Failed to save profile. Please try again.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="psp-page animate-fade-in">

      {/* Header */}
      <div className="psp-header">
        <div className="psp-badge">Phase 2D Complete ✅</div>
        <h1 className="psp-title">Complete Your Profile</h1>
        <p className="psp-sub">Tell us about yourself so we can personalise your experience</p>
      </div>

      <form onSubmit={handleSubmit} className="psp-card">

        {/* ── Avatar ── */}
        <section className="psp-section">
          <h2 className="psp-section-title"><User size={18}/> Profile Photo</h2>
          <div className="avatar-row">
            <div className="avatar-frame">
              {avatar
                ? <img src={avatar} alt="avatar" className="avatar-img" />
                : <div className="avatar-initials">{(user?.name || 'D').charAt(0).toUpperCase()}</div>
              }
              <label htmlFor="avatar-input" className="avatar-overlay" title="Upload photo">
                <Camera size={22} />
              </label>
              <input id="avatar-input" type="file" accept="image/*"
                onChange={handleAvatarChange} className="avatar-hidden-input" disabled={isSaving}/>
            </div>
            <div className="avatar-hint-box">
              <p className="avatar-hint-title">Upload a profile picture</p>
              <p className="avatar-hint-sub">JPG, PNG or GIF · Max 2 MB</p>
              <p className="avatar-hint-sub">Hover over the circle and click to choose a photo</p>
            </div>
          </div>
        </section>

        <hr className="psp-divider"/>

        {/* ── Academic Details ── */}
        <section className="psp-section">
          <h2 className="psp-section-title"><GraduationCap size={18}/> Academic Details</h2>

          {/* College */}
          <div className="psp-field">
            <label htmlFor="college" className="psp-label">
              <Building2 size={15}/> College / University <span className="req">*</span>
            </label>
            <input
              id="college" type="text"
              placeholder="e.g. VIT University, BITS Pilani…"
              value={college}
              onChange={e => { setCollege(e.target.value); setErrors(prev => ({ ...prev, college: null })); }}
              className={`psp-input ${errors.college ? 'psp-input-error' : ''}`}
              disabled={isSaving}
            />
            {errors.college && <span className="psp-err">{errors.college}</span>}
          </div>

          {/* Branch + Year row */}
          <div className="psp-row">
            <div className="psp-field">
              <label htmlFor="branch" className="psp-label">
                <BookOpen size={15}/> Branch <span className="req">*</span>
              </label>
              <select
                id="branch" value={branch}
                onChange={e => { setBranch(e.target.value); setErrors(prev => ({ ...prev, branch: null })); }}
                className={`psp-select ${errors.branch ? 'psp-input-error' : ''}`}
                disabled={isSaving}
              >
                <option value="">Select branch…</option>
                {BRANCH_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
              {errors.branch && <span className="psp-err">{errors.branch}</span>}
            </div>

            <div className="psp-field">
              <label htmlFor="gradYear" className="psp-label">
                <GraduationCap size={15}/> Graduation Year <span className="req">*</span>
              </label>
              <select
                id="gradYear" value={gradYear}
                onChange={e => { setGradYear(e.target.value); setErrors(prev => ({ ...prev, gradYear: null })); }}
                className={`psp-select ${errors.gradYear ? 'psp-input-error' : ''}`}
                disabled={isSaving}
              >
                <option value="">Select year…</option>
                {YEAR_OPTIONS.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
              {errors.gradYear && <span className="psp-err">{errors.gradYear}</span>}
            </div>
          </div>
        </section>

        <hr className="psp-divider"/>

        {/* ── Skills ── */}
        <section className="psp-section">
          <h2 className="psp-section-title">⚡ Technical Skills</h2>

          {/* Skill input */}
          <div className="psp-field">
            <label htmlFor="skillInput" className="psp-label">
              Add Skills <span className="req">*</span>
            </label>
            <div className="skill-input-row">
              <input
                id="skillInput" type="text"
                placeholder="Type a skill and press Enter…"
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="psp-input"
                disabled={isSaving}
              />
              <button type="button" className="skill-add-btn"
                onClick={() => addSkill(skillInput)} disabled={isSaving || !skillInput.trim()}>
                <Plus size={20}/>
              </button>
            </div>
            {errors.skills && <span className="psp-err">{errors.skills}</span>}
          </div>

          {/* Active tags */}
          {skills.length > 0 && (
            <div className="skill-tags-box animate-fade-in">
              {skills.map(s => (
                <span key={s} className="skill-tag">
                  {s}
                  <button type="button" className="skill-remove"
                    onClick={() => removeSkill(s)} disabled={isSaving}>
                    <X size={12}/>
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* Popular pills */}
          <div className="popular-section">
            <p className="popular-label">Quick add popular skills:</p>
            <div className="popular-pills">
              {POPULAR_SKILLS.map(p => {
                const added = skills.includes(p);
                return (
                  <button key={p} type="button"
                    className={`popular-pill ${added ? 'pill-added' : ''}`}
                    onClick={() => addSkill(p)}
                    disabled={isSaving || added}
                  >
                    {added && <CheckCircle size={12}/>} {p}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <hr className="psp-divider"/>

        {/* Submit */}
        <div className="psp-submit-row">
          <Button type="submit" variant="primary"
            className="psp-save-btn" isLoading={isSaving} disabled={isSaving}>
            Save Profile & Continue
          </Button>
        </div>

      </form>
    </div>
  );
};

export default ProfileSetupPage;
