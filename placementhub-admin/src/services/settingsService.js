// Initial Mock Data for Settings & Admin Roles Module

const INITIAL_SYSTEM_SETTINGS = {
  collegeName: 'PlacementHub Institute of Technology',
  currentBatchYear: '2026',
  defaultCutoffCgpa: '7.5',
  maintenanceMode: false,
  emailAlertsStudentReg: true,
  emailAlertsDrivePublished: true,
  emailAlertsModerationFlag: true,
  themeMode: 'dark',
  accentColor: 'indigo'
};

const INITIAL_ADMIN_USERS = [
  {
    id: 'ADM-01',
    name: 'Syed Mohammed Umar',
    email: 'admin@placementhub.com',
    role: 'Super Admin',
    department: 'Placement Cell & CDC',
    status: 'Active',
    permissions: ['Students', 'Companies', 'LMS', 'Interview', 'Calendar', 'Readiness', 'Discussion', 'Reports', 'Settings']
  },
  {
    id: 'ADM-02',
    name: 'Dr. Ramesh Kumar',
    email: 'ramesh.k@placementhub.edu',
    role: 'Placement Officer',
    department: 'CDC & Corporate Relations',
    status: 'Active',
    permissions: ['Students', 'Companies', 'Calendar', 'Reports']
  },
  {
    id: 'ADM-03',
    name: 'Prof. Anitha Rao',
    email: 'anitha.rao@placementhub.edu',
    role: 'Department Coordinator',
    department: 'Computer Science (CSE)',
    status: 'Active',
    permissions: ['Students', 'LMS', 'Readiness']
  }
];

const STORAGE_KEYS = {
  SETTINGS: 'placementhub_admin_system_settings',
  ROLES: 'placementhub_admin_roles_users'
};

export const getSystemSettings = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(INITIAL_SYSTEM_SETTINGS));
      return INITIAL_SYSTEM_SETTINGS;
    }
    return JSON.parse(data);
  } catch (err) {
    return INITIAL_SYSTEM_SETTINGS;
  }
};

export const saveSystemSettings = (settings) => {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
};

export const getAdminUsers = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.ROLES);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.ROLES, JSON.stringify(INITIAL_ADMIN_USERS));
      return INITIAL_ADMIN_USERS;
    }
    return JSON.parse(data);
  } catch (err) {
    return INITIAL_ADMIN_USERS;
  }
};

export const saveAdminUsers = (users) => {
  localStorage.setItem(STORAGE_KEYS.ROLES, JSON.stringify(users));
};

export const addAdminUser = (userData) => {
  const users = getAdminUsers();
  const newUser = {
    ...userData,
    id: `ADM-${Date.now().toString().slice(-4)}`,
    status: userData.status || 'Active',
    permissions: userData.permissions || ['Students', 'Companies']
  };
  saveAdminUsers([newUser, ...users]);
  return newUser;
};

export const deleteAdminUser = (id) => {
  const users = getAdminUsers();
  saveAdminUsers(users.filter((u) => u.id !== id));
  return true;
};
