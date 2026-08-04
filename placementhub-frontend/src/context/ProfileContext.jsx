import React, { createContext, useState, useEffect } from 'react';

// Initial dummy profile data
  // Initial dummy profile data
const defaultProfile = {
  name: 'Syed Mohammed Umar',
  usn: '1PH22CS045',
  dept: 'Computer Science & Engineering',
  batch: '2026',
  email: 'umar.student@placementhub.edu',
  phone: '+91 98765 43210',
  cgpa: '8.75',
  backlogs: '0',
  tenthPct: '94.5%',
  twelfthPct: '91.2%',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Umar',
  github: 'https://github.com/syedumar',
  linkedin: 'https://linkedin.com/in/syedumar',
  portfolio: 'https://syedumar.dev',
  targetRole: 'Software Development Engineer (SDE-1)',
  bio: 'Final-year Computer Science student passionate about full-stack web engineering, distributed systems, and competitive programming. Preparing for Tier-1 campus placement drives.',
  skills: ['Data Structures & Algorithms', 'Java', 'React.js', 'Spring Boot', 'SQL / PostgreSQL', 'Docker', 'AWS'],
  projects: [
    { title: 'PlacementHub Platform', tech: 'React, Spring Boot, PostgreSQL', desc: 'Enterprise placement management portal with drive tracking, readiness analytics, and AI ATS resume evaluator.' },
    { title: 'Distributed Cache System', tech: 'Java, Redis, System Design', desc: 'High-concurrency cache implementation with LRU eviction and memory optimization.' }
  ],
  resume: null
};

export const ProfileContext = createContext({
  profile: defaultProfile,
  updateProfile: () => {}
});

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.name !== 'John Doe' && parsed.usn) {
          return { ...defaultProfile, ...parsed };
        }
      }
    } catch (e) {
      console.error(e);
    }
    localStorage.setItem('profile', JSON.stringify(defaultProfile));
    return defaultProfile;
  });

  const updateProfile = (updates) => {
    setProfile((prev) => {
      const merged = { ...prev, ...updates };
      localStorage.setItem('profile', JSON.stringify(merged));
      return merged;
    });
  };

  useEffect(() => {
    localStorage.setItem('profile', JSON.stringify(profile));
  }, [profile]);

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};
