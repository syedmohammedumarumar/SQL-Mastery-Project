export const hasPermission = (user, requiredRole) => {
  if (!user) return false;
  return user.role === requiredRole;
};
export default hasPermission;
