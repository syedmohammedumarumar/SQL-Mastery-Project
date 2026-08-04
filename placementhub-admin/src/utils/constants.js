export const APP_NAME = 'PlacementHub Admin';
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const USER_ROLES = {
  ADMIN: 'admin',
  STUDENT: 'student',
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'admin_token',
  THEME: 'theme',
};
