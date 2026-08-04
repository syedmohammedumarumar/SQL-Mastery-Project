import api from './api';

// Initial Mock Data for Placement Calendar Module

const INITIAL_EVENTS = [
  {
    id: 'EVT-101',
    title: 'Google SDE Campus Placement Drive',
    company: 'Google Inc.',
    type: 'Placement Drive',
    date: '2026-08-14',
    time: '09:00 AM - 05:00 PM',
    location: 'Main Auditorium & CS Labs',
    description: 'Online coding assessment followed by technical interview rounds for shortlisted SDE-1 candidates.',
    depts: ['CSE', 'IT', 'ECE'],
    color: 'var(--primary)'
  },
  {
    id: 'EVT-102',
    title: 'Microsoft Pre-Placement Talk (PPT)',
    company: 'Microsoft',
    type: 'Pre-Placement Talk',
    date: '2026-08-12',
    time: '02:00 PM - 04:00 PM',
    location: 'Virtual Zoom Seminar',
    description: 'Interactive session with Microsoft recruiters discussing job roles, culture, and interview prep tips.',
    depts: ['CSE', 'IT', 'ECE', 'EEE'],
    color: '#6366f1'
  },
  {
    id: 'EVT-103',
    title: 'Amazon Registration Deadline',
    company: 'Amazon',
    type: 'Registration Deadline',
    date: '2026-08-17',
    time: '11:59 PM (Strict)',
    location: 'PlacementHub Portal',
    description: 'Last date for eligible students (CGPA 7.5+) to submit resume and register for Amazon SDE campus drive.',
    depts: ['CSE', 'IT', 'ECE'],
    color: 'var(--danger)'
  },
  {
    id: 'EVT-104',
    title: 'Goldman Sachs Quant Interview Round 1',
    company: 'Goldman Sachs',
    type: 'Interview Round',
    date: '2026-08-28',
    time: '10:00 AM - 01:00 PM',
    location: 'CDC Seminar Hall 2',
    description: 'Technical interviews for shortlisted candidates covering Math, Algorithms, and System Design.',
    depts: ['CSE', 'IT', 'ECE', 'EEE', 'MECH'],
    color: '#f59e0b'
  },
  {
    id: 'EVT-105',
    title: 'Infosys System Engineer Drive Registration',
    company: 'Infosys',
    type: 'Registration Deadline',
    date: '2026-08-05',
    time: '06:00 PM',
    location: 'PlacementHub Portal',
    description: 'Registration closes for Infosys Specialist Programmer and SE roles.',
    depts: ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'],
    color: 'var(--danger)'
  },
  {
    id: 'EVT-106',
    title: 'Qualcomm Embedded Systems Interview Round 2',
    company: 'Qualcomm',
    type: 'Interview Round',
    date: '2026-08-20',
    time: '09:30 AM - 01:30 PM',
    location: 'ECE Lab Block B',
    description: 'Final technical and HR rounds for Qualcomm Hardware & Embedded Engineer roles.',
    depts: ['ECE', 'EEE'],
    color: '#f59e0b'
  }
];

const STORAGE_KEY = 'placementhub_admin_calendar_events';

export const getEvents = async () => {
  try {
    const response = await api.get('/calendar/events');
    if (response.data && response.data.data && response.data.data.content) {
      const events = response.data.data.content.map(e => ({
        id: e.id,
        title: e.title,
        company: e.companyName || 'Campus',
        type: e.eventType || 'Placement Drive',
        date: e.eventDate ? e.eventDate.substring(0, 10) : new Date().toISOString().substring(0, 10),
        time: '09:00 AM',
        location: e.venue || 'Main Auditorium',
        description: e.description || '',
        depts: e.eligibleDepartments || ['CSE', 'IT', 'ECE'],
        color: e.eventType === 'PLACEMENT_DRIVE' ? 'var(--primary)' : '#6366f1'
      }));
      if (events.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
        return events;
      }
    }
  } catch (error) {
    console.warn('Backend calendar events API fallback:', error.message);
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    let stored = raw ? JSON.parse(raw) : [];
    const existingIds = new Set(stored.map(e => String(e.id)));
    const missing = INITIAL_EVENTS.filter(e => !existingIds.has(String(e.id)));
    if (missing.length > 0) {
      stored = [...stored, ...missing];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    }
    return stored;
  } catch (err) {
    return INITIAL_EVENTS;
  }
};

export const saveEvents = (events) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
};

export const addEvent = async (eventData) => {
  try {
    const payload = {
      title: eventData.title,
      eventType: eventData.type ? eventData.type.toUpperCase().replace(/ /g, '_') : 'PLACEMENT_DRIVE',
      companyName: eventData.company || '',
      eventDate: eventData.date ? `${eventData.date}T09:00:00` : new Date().toISOString(),
      venue: eventData.location || 'Main Auditorium',
      description: eventData.description || ''
    };
    const response = await api.post('/calendar/events', payload);
    if (response.data && response.data.data) {
      return response.data.data;
    }
  } catch (error) {
    console.warn('Backend add event error, using local:', error.message);
  }
  const list = await getEvents();
  const newEvent = {
    ...eventData,
    id: `EVT-${Date.now().toString().slice(-4)}`,
    depts: Array.isArray(eventData.depts) ? eventData.depts : ['CSE', 'IT'],
    color:
      eventData.type === 'Placement Drive' ? 'var(--primary)' :
      eventData.type === 'Pre-Placement Talk' ? '#6366f1' :
      eventData.type === 'Registration Deadline' ? 'var(--danger)' : '#f59e0b'
  };
  saveEvents([newEvent, ...list]);
  return newEvent;
};

export const updateEvent = async (id, updatedFields) => {
  try {
    const response = await api.put(`/calendar/events/${id}`, updatedFields);
    if (response.data && response.data.data) return response.data.data;
  } catch (error) {
    console.warn('Backend update event error, using local:', error.message);
  }
  const list = await getEvents();
  const index = list.findIndex((e) => e.id === id || e.id === parseInt(id));
  if (index === -1) return null;
  const updated = {
    ...list[index],
    ...updatedFields,
    color:
      updatedFields.type === 'Placement Drive' ? 'var(--primary)' :
      updatedFields.type === 'Pre-Placement Talk' ? '#6366f1' :
      updatedFields.type === 'Registration Deadline' ? 'var(--danger)' : '#f59e0b'
  };
  list[index] = updated;
  saveEvents(list);
  return updated;
};

export const deleteEvent = async (id) => {
  try {
    await api.delete(`/calendar/events/${id}`);
    return true;
  } catch (error) {
    console.warn('Backend delete event error, using local:', error.message);
  }
  const list = await getEvents();
  saveEvents(list.filter((e) => e.id !== id));
  return true;
};
