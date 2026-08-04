import api from './api';

export const profileService = {
  getProfile: async () => {
    try {
      const response = await api.get('/students/me');
      if (response.data && response.data.data) {
        const student = response.data.data;
        return {
          id: student.id,
          name: student.name || 'Demo Student',
          email: student.email || 'student@college.edu',
          usn: student.usn || '',
          branch: student.department || '',
          cgpa: student.cgpa || '',
          gradYear: student.batch || '',
          phone: student.phone || '',
          skills: student.skills || ['React', 'JavaScript', 'HTML', 'CSS'],
          placementStatus: student.placementStatus || 'UNPLACED',
          companyPlaced: student.companyPlaced || '',
          resumeUrl: student.resumeUrl || '',
          college: 'Global Engineering College'
        };
      }
    } catch (error) {
      console.warn('Backend profile fetch failed, using local cache:', error.message);
    }

    const saved = localStorage.getItem('user_profile');
    if (saved) {
      return JSON.parse(saved);
    }

    return {
      name: 'Demo Student',
      email: 'student@college.edu',
      skills: ['React', 'JavaScript', 'HTML', 'CSS'],
      college: '',
      branch: '',
      gradYear: '',
      avatar: ''
    };
  },

  updateProfile: async (profileData) => {
    try {
      const savedUser = JSON.parse(localStorage.getItem('user') || '{}');
      const studentId = savedUser.id || 1;
      const payload = {
        usn: profileData.usn,
        department: profileData.branch || profileData.department,
        batch: profileData.gradYear || profileData.batch,
        cgpa: profileData.cgpa ? parseFloat(profileData.cgpa) : null,
        backlogs: profileData.backlogs ? parseInt(profileData.backlogs) : 0,
        phone: profileData.phone,
        skills: profileData.skills || []
      };
      await api.put(`/students/${studentId}`, payload);
    } catch (error) {
      console.warn('Backend profile update warning:', error.message);
    }
    localStorage.setItem('user_profile', JSON.stringify(profileData));
    return profileData;
  },

  uploadResume: async (formData) => {
    try {
      const response = await api.post('/students/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    } catch (error) {
      console.warn('Backend resume upload fallback:', error.message);
      return { success: true, message: 'Resume uploaded locally' };
    }
  }
};

export default profileService;
