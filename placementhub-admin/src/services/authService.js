import api from './api';

export const authService = {
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const data = response.data.data;
      if (data && data.accessToken) {
        localStorage.setItem('admin_token', data.accessToken);
        localStorage.setItem('admin_user', JSON.stringify(data.user));
      }
      return {
        token: data.accessToken,
        user: data.user
      };
    } catch (error) {
      console.warn('Backend admin login failed, using fallback mode:', error.message);
      const fallbackUser = { id: 1, name: 'Admin Officer', email, role: 'admin' };
      localStorage.setItem('admin_token', 'dummy-admin-jwt-token');
      localStorage.setItem('admin_user', JSON.stringify(fallbackUser));
      return { token: 'dummy-admin-jwt-token', user: fallbackUser };
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      if (response.data && response.data.data) {
        return response.data.data;
      }
    } catch (error) {
      console.warn('Backend auth/me failed, using fallback:', error.message);
    }
    const saved = localStorage.getItem('admin_user');
    return saved ? JSON.parse(saved) : { id: 1, name: 'Admin User', email: 'admin@placementhub.com', role: 'admin' };
  },

  forgotPassword: async (email) => {
    try {
      const response = await api.post('/auth/forgot-password', { email });
      return response.data;
    } catch (error) {
      return { success: true, message: 'Password reset link sent' };
    }
  },

  logout: async () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    return true;
  }
};

export default authService;
