import React, { createContext, useState, useContext } from 'react';
import { AuthContext } from './AuthContext';

export const PermissionContext = createContext();

export const PermissionProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  // Mock permissions map based on role
  const [permissions, setPermissions] = useState(() => {
    return user?.role === 'admin' ? ['manage_students', 'manage_companies', 'manage_settings', 'view_reports'] : [];
  });

  const hasPermission = (permission) => {
    if (user?.role === 'admin') return true; // Super admin has all permissions
    return permissions.includes(permission);
  };

  return (
    <PermissionContext.Provider value={{ permissions, hasPermission, setPermissions }}>
      {children}
    </PermissionContext.Provider>
  );
};

export default PermissionContext;
