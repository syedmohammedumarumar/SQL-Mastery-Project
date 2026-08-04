import api from './api';

export const calendarService = {
  getEvents: async () => {
    try {
      const response = await api.get('/calendar/upcoming');
      if (response.data && response.data.data) {
        return response.data.data.map(e => ({
          id: e.id,
          title: e.title,
          type: e.eventType || 'Drive',
          company: e.companyName || 'Campus Event',
          date: e.eventDate ? e.eventDate.substring(0, 10) : new Date().toISOString().substring(0, 10),
          time: '10:00 AM',
          venue: e.venue || 'Main Auditorium',
          description: e.description || 'Placement Event'
        }));
      }
    } catch (error) {
      console.warn('Backend calendar API fallback:', error.message);
    }
    return [];
  }
};

export default calendarService;
