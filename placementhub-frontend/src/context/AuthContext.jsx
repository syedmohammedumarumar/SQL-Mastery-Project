import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('token');
    return token ? { id: 1, name: 'Demo Student', email: 'student@college.edu', role: 'student' } : null;
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('token');
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUser({ id: 1, name: 'Demo Student', email, role: 'student' });
    setIsAuthenticated(true);
    localStorage.setItem('token', 'dummy-jwt-token');
    setLoading(false);
    return true;
  };

  const register = async (name, email, password) => {
    setLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUser({ id: 1, name, email, role: 'student' });
    setIsAuthenticated(true);
    localStorage.setItem('token', 'dummy-jwt-token');
    setLoading(false);
    return true;
  };

  const forgotPassword = async (email) => {
    setLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    return true;
  };

  const resetPassword = async (token, password) => {
    setLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, register, forgotPassword, resetPassword, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
export default AuthContext;
