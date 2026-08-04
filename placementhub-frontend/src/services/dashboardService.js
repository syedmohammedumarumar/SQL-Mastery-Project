import api from './api';

export const dashboardService = {
  getStats: async () => {
    // In production, this would make an API call:
    // const response = await api.get('/dashboard/stats');
    // return response.data;
    
    // Returning rich mock data for Phase 3B dashboard widgets
    return {
      readinessScore: 78,
      readinessChecklist: [
        { label: 'Upload & Parse Resume', completed: true, points: 30 },
        { label: 'Link LinkedIn & GitHub', completed: true, points: 15 },
        { label: 'Complete Academic Profiles', completed: true, points: 20 },
        { label: 'Verify Email & Contact Details', completed: true, points: 13 },
        { label: 'Attempt First Mock Test', completed: false, points: 22 },
      ],
      recentActivity: [
        {
          title: "Application Status Update",
          desc: "Google application status shifted to 'Technical Round 1 Scheduled'",
          time: "2 hours ago",
          type: "application",
          color: "#3b82f6",
        },
        {
          title: "Mock Test Completed",
          desc: "You scored 88% in Mock Test #4 (Data Structures)",
          time: "Yesterday, 4:30 PM",
          type: "test",
          color: "#10b981",
        },
        {
          title: "Resume Parsed",
          desc: "New resume successfully parsed, readiness score bumped by +5 pts",
          time: "2 days ago",
          type: "profile",
          color: "#8b5cf6",
        },
        {
          title: "Roadmap Milestone",
          desc: "Completed 'Advanced Dynamic Programming' module",
          time: "3 days ago",
          type: "roadmap",
          color: "#eab308",
        }
      ],
      notifications: [
        {
          id: 1,
          type: 'critical',
          message: 'Microsoft drive registration closing in 12 hours. Ensure eligibility requirements match.',
          category: 'Placement Drive',
        },
        {
          id: 2,
          type: 'warning',
          message: 'Mock Interview with Alumni scheduled for Friday at 3:00 PM. Update your resume beforehand.',
          category: 'Interview Scheduler',
        },
        {
          id: 3,
          type: 'info',
          message: 'Pre-placement talk by Adobe starts tomorrow at 11:00 AM in the Seminar Hall.',
          category: 'Pre-Placement Talk',
        }
      ],
      progressTrend: [
        { label: 'Week 1', score: 45 },
        { label: 'Week 2', score: 52 },
        { label: 'Week 3', score: 60 },
        { label: 'Week 4', score: 68 },
        { label: 'Week 5', score: 72 },
        { label: 'Week 6', score: 78 }
      ]
    };
  }
};

export default dashboardService;
