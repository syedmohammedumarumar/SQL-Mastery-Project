import React, { createContext, useState, useEffect } from 'react';

const defaultPreferences = {
  notifications: true,
  emailUpdates: false,
  darkMode: false // optional, could be synced with ThemeContext
};

export const PreferencesContext = createContext({
  preferences: defaultPreferences,
  updatePreferences: () => {}
});

export const PreferencesProvider = ({ children }) => {
  const [preferences, setPreferences] = useState(() => {
    const saved = localStorage.getItem('preferences');
    return saved ? JSON.parse(saved) : defaultPreferences;
  });

  const updatePreferences = (updates) => {
    setPreferences((prev) => {
      const merged = { ...prev, ...updates };
      localStorage.setItem('preferences', JSON.stringify(merged));
      return merged;
    });
  };

  useEffect(() => {
    localStorage.setItem('preferences', JSON.stringify(preferences));
  }, [preferences]);

  return (
    <PreferencesContext.Provider value={{ preferences, updatePreferences }}>
      {children}
    </PreferencesContext.Provider>
  );
};
