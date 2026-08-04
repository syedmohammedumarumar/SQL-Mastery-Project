import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('admin_user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        console.error('Failed to parse saved admin user', e);
      }
    }
    const token = localStorage.getItem('admin_token');
    return token
      ? {
          id: 'adm-101',
          name: 'Syed Mohammed Umar',
          email: 'admin@placementhub.com',
          role: 'Super Admin',
          department: 'Placement Cell & CDC',
          phone: '+91 98765 43210',
          lastLogin: new Date().toLocaleString(),
          avatarUrl: null
        }
      : null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('admin_token');
  });

  const [loading, setLoading] = useState(false);

  const login = async (email, password, rememberMe = true) => {
    setLoading(true);
    // Simulate server auth delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const mockAdmin = {
      id: 'adm-101',
      name: 'Syed Mohammed Umar',
      email: email || 'admin@placementhub.com',
      role: 'Super Admin',
      department: 'Placement Cell & CDC',
      phone: '+91 98765 43210',
      lastLogin: new Date().toLocaleString(),
      avatarUrl: null
    };

    setUser(mockAdmin);
    setIsAuthenticated(true);

    if (rememberMe) {
      localStorage.setItem('admin_token', 'mock-jwt-token-placementhub-admin-2026');
      localStorage.setItem('admin_user', JSON.stringify(mockAdmin));
    } else {
      sessionStorage.setItem('admin_token', 'mock-jwt-token-placementhub-admin-2026');
    }

    setLoading(false);
    return true;
  };

  const updateProfile = async (updatedData) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));

    const newUserData = { ...user, ...updatedData };
    setUser(newUserData);
    localStorage.setItem('admin_user', JSON.stringify(newUserData));

    setLoading(false);
    return true;
  };

  const forgotPassword = async (_email) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
    return true;
  };

  const changePassword = async (_currentPassword, _newPassword) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    sessionStorage.removeItem('admin_token');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        updateProfile,
        forgotPassword,
        changePassword,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
