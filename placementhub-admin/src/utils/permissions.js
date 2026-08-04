export const checkPermission = (user, requiredPermission) => {
  if (!user) return false;
  if (user.role === 'admin') return true; // Super admin bypass
  
  // Custom role permissions rules matching context checks
  const permissionsMap = {
    admin: ['manage_students', 'manage_companies', 'manage_settings', 'view_reports'],
    moderator: ['manage_students', 'view_reports'],
  };

  const userPermissions = permissionsMap[user.role] || [];
  return userPermissions.includes(requiredPermission);
};
