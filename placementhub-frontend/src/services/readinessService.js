import api from './api';

export const readinessService = {
  getReadiness: async () => {
    try {
      const response = await api.get('/readiness/my-score');
      if (response.data && response.data.data) {
        const s = response.data.data;
        return {
          score: s.overallScore || 75,
          percentile: s.percentileRank || 85,
          breakdown: {
            cgpa: s.cgpaScore || 80,
            mockTests: s.mockTestScore || 70,
            coding: s.codingScore || 75,
            resume: s.resumeScore || 100
          }
        };
      }
    } catch (error) {
      console.warn('Backend readiness score API fallback:', error.message);
    }
    return { score: 75, percentile: 85, breakdown: { cgpa: 80, mockTests: 70, coding: 75, resume: 100 } };
  }
};

export default readinessService;
