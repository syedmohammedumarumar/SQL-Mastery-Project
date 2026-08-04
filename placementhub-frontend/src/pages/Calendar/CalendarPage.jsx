import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Award, Users, ChevronLeft, ChevronRight, Briefcase, MapPin, CheckCircle, ExternalLink, AlertCircle, CalendarRange, ListTodo, ClipboardCopy, Send } from 'lucide-react';
import './CalendarPage.css';

// Mock list of events matching our companies data
const MOCK_EVENTS = [
  {
    id: 1,
    company: 'Amazon',
    role: 'SDE Intern / Full Time',
    type: 'Deadline',
    date: '2026-07-22',
    package: '44 LPA',
    cgpa: '7.5 CGPA',
    branches: ['CSE', 'ISE', 'ECE'],
    description: 'Application portal closes tonight at 11:59 PM. Make sure your resume is updated.'
  },
  {
    id: 2,
    company: 'Google',
    role: 'Software Development Engineer',
    type: 'Deadline',
    date: '2026-07-25',
    package: '45 LPA',
    cgpa: '8.0 CGPA',
    branches: ['CSE', 'ISE', 'ECE'],
    description: 'Online application submission deadline. Verify all profile details before submitting.'
  },
  {
    id: 3,
    company: 'Amazon',
    role: 'SDE Intern / Full Time',
    type: 'Drive',
    date: '2026-07-26',
    package: '44 LPA',
    cgpa: '7.5 CGPA',
    branches: ['CSE', 'ISE', 'ECE'],
    description: 'Online Assessment (OA) link will be sent to shortlisted candidates. Test window open for 24h.'
  },
  {
    id: 4,
    company: 'Google',
    role: 'Software Development Engineer',
    type: 'Drive',
    date: '2026-07-28',
    package: '45 LPA',
    cgpa: '8.0 CGPA',
    branches: ['CSE', 'ISE', 'ECE'],
    description: 'Round 1 technical phone screen interviews begin for shortlisted candidates.'
  },
  {
    id: 5,
    company: 'Meta',
    role: 'Production Engineer',
    type: 'Deadline',
    date: '2026-07-29',
    package: '55 LPA',
    cgpa: '8.5 CGPA',
    branches: ['CSE', 'ISE'],
    description: 'Meta referral application deadline. Ensure GitHub links and personal portfolio are attached.'
  },
  {
    id: 6,
    company: 'Microsoft',
    role: 'SDE Core Engineering',
    type: 'Deadline',
    date: '2026-07-30',
    package: '51 LPA',
    cgpa: '8.0 CGPA',
    branches: ['CSE', 'ISE', 'ECE', 'EEE'],
    description: 'Microsoft campus application portal closes.'
  },
  {
    id: 7,
    company: 'Microsoft',
    role: 'SDE Core Engineering',
    type: 'Drive',
    date: '2026-08-02',
    package: '51 LPA',
    cgpa: '8.0 CGPA',
    branches: ['CSE', 'ISE', 'ECE', 'EEE'],
    description: 'Microsoft recruitment drive begins on-campus with PPT (Pre-Placement Talk) followed by OA.'
  },
  {
    id: 8,
    company: 'Netflix',
    role: 'Software Engineer',
    type: 'Drive',
    date: '2026-08-05',
    package: '60 LPA',
    cgpa: '9.0 CGPA',
    branches: ['CSE', 'ISE'],
    description: 'Technical interviews and System Design rounds start.'
  },
  {
    id: 9,
    company: 'TCS',
    role: 'Digital Developer',
    type: 'Deadline',
    date: '2026-08-10',
    package: '7.2 LPA',
    cgpa: '6.0 CGPA',
    branches: ['All Branches'],
    description: 'TCS NQT (National Qualifier Test) registration closes. Standard and Digital role tracks.'
  },
  {
    id: 10,
    company: 'TCS',
    role: 'Digital Developer',
    type: 'Drive',
    date: '2026-08-15',
    package: '7.2 LPA',
    cgpa: '6.0 CGPA',
    branches: ['All Branches'],
    description: 'TCS NQT National level online coding test window opens.'
  }
];

// Mock list of categorized schedules for Phase 8B
const MOCK_SCHEDULES = {
  deadlines: [
    { id: 'd1', company: 'Amazon', role: 'SDE Intern', date: '2026-07-22', time: '11:59 PM', package: '44 LPA', cgpa: '7.5', status: 'Pending' },
    { id: 'd2', company: 'Google', role: 'SDE Core', date: '2026-07-25', time: '06:00 PM', package: '45 LPA', cgpa: '8.0', status: 'Pending' },
    { id: 'd3', company: 'Meta', role: 'Production Engineer', date: '2026-07-29', time: '11:59 PM', package: '55 LPA', cgpa: '8.5', status: 'Pending' },
    { id: 'd4', company: 'Microsoft', role: 'SDE Core', date: '2026-07-30', time: '05:00 PM', package: '51 LPA', cgpa: '8.0', status: 'Pending' },
    { id: 'd5', company: 'TCS', role: 'Digital Developer', date: '2026-08-10', time: '11:59 PM', package: '7.2 LPA', cgpa: '6.0', status: 'Pending' }
  ],
  tests: [
    { id: 't1', company: 'Amazon', testName: 'Online Coding Challenge', platform: 'HackerRank', date: '2026-07-26', time: '10:00 AM', duration: '90 min', status: 'Scheduled' },
    { id: 't2', company: 'Microsoft', testName: 'Core Coding Round', platform: 'Microsoft Assessment Portal', date: '2026-08-02', time: '02:00 PM', duration: '120 min', status: 'Scheduled' },
    { id: 't3', company: 'TCS', testName: 'National Qualifier Test (NQT)', platform: 'TCS iON Portal', date: '2026-08-15', time: '09:00 AM', duration: '180 min', status: 'Pending' }
  ],
  interviews: [
    { id: 'i1', company: 'Google', round: 'Technical Screen (Round 1)', interviewer: 'Senior Googler', mode: 'Google Meet', date: '2026-07-28', time: '11:00 AM', status: 'Confirmed', link: 'https://meet.google.com/xyz-abc-123' },
    { id: 'i2', company: 'Google', round: 'Googleyness & Leadership', interviewer: 'Engineering Lead', mode: 'Google Meet', date: '2026-07-30', time: '02:00 PM', status: 'Confirmed', link: 'https://meet.google.com/pqr-stu-456' },
    { id: 'i3', company: 'Netflix', round: 'System Design & Concurrency', interviewer: 'Staff Systems Engineer', mode: 'Zoom', date: '2026-08-05', time: '04:00 PM', status: 'Scheduled', link: 'https://zoom.us/j/9876543210' }
  ]
};

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const CalendarPage = () => {
  const [activeView, setActiveView] = useState('calendar'); // 'calendar' or 'schedule'
  const [currentMonth, setCurrentMonth] = useState(6); // Default to July
  const [currentYear, setCurrentYear] = useState(2026);
  const [selectedDate, setSelectedDate] = useState('2026-07-21');
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [filterType, setFilterType] = useState('All');
  const [registeredDeadlines, setRegisteredDeadlines] = useState([]);
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'warning', text: 'Amazon registration closes in 2 hours! Ensure your profile resume is up to date.', timestamp: '2h remaining' },
    { id: 2, type: 'info', text: 'Microsoft Recruitment PPT starts at 02:00 PM on August 2 in On-Campus Seminar Hall.', timestamp: 'Upcoming' },
    { id: 3, type: 'success', text: 'Your resume was successfully verified by the Placement Cell.', timestamp: 'Completed' }
  ]);

  const dismissNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Handle month/year switching
  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  // Generate date grid helper variables
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

  // Create formatted grid of dates (with padding)
  const calendarDays = [];
  for (let i = 0; i < firstDayIndex; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const formattedDay = day < 10 ? `0${day}` : `${day}`;
    const formattedMonth = (currentMonth + 1) < 10 ? `0${currentMonth + 1}` : `${currentMonth + 1}`;
    calendarDays.push(`${currentYear}-${formattedMonth}-${formattedDay}`);
  }

  // Get active events for the selected date
  const eventsForSelectedDate = MOCK_EVENTS.filter(
    (event) => event.date === selectedDate && (filterType === 'All' || event.type === filterType)
  );

  // Apply application trigger for calendar
  const handleApply = (id, companyName) => {
    if (appliedJobs.includes(id)) return;
    setAppliedJobs([...appliedJobs, id]);
    alert(`Successfully applied for the ${companyName} drive on PlacementHub!`);
  };

  // Register for deadlines in list view
  const handleRegisterDeadline = (id, company) => {
    if (registeredDeadlines.includes(id)) return;
    setRegisteredDeadlines([...registeredDeadlines, id]);
    alert(`Registered successfully for ${company} recruitment drive!`);
  };

  return (
    <div className="calendar-page-container fade-in">
      <div className="calendar-header-section">
        <div className="title-and-tabs">
          <h1>
            <CalendarIcon className="calendar-icon" size={24} />
            Placement Scheduler
          </h1>
          <div className="view-toggle-tabs">
            <button
              className={`view-tab-btn ${activeView === 'calendar' ? 'active' : ''}`}
              onClick={() => setActiveView('calendar')}
            >
              <CalendarRange size={16} /> Calendar View
            </button>
            <button
              className={`view-tab-btn ${activeView === 'schedule' ? 'active' : ''}`}
              onClick={() => setActiveView('schedule')}
            >
              <ListTodo size={16} /> Recruitment Schedule
            </button>
          </div>
        </div>
        <p className="subtitle">
          Track upcoming company visits, test dates, registration deadlines, and interview times in one unified workspace.
        </p>
      </div>

      {notifications.length > 0 && (
        <div className="notifications-container">
          <div className="notifications-header">
            <h3>🔔 Urgent Placement Alerts</h3>
            <button className="clear-all-btn" onClick={() => setNotifications([])}>Clear All</button>
          </div>
          <div className="notifications-list-grid">
            {notifications.map((n) => (
              <div key={n.id} className={`notification-card glass ${n.type}`}>
                <div className="notification-card-body">
                  <span className="notif-badge">
                    {n.type === 'warning' && '⚠️'}
                    {n.type === 'info' && 'ℹ️'}
                    {n.type === 'success' && '✅'}
                  </span>
                  <p className="notif-text">{n.text}</p>
                </div>
                <div className="notif-footer-row">
                  <span className="notif-time">{n.timestamp}</span>
                  <button className="notif-dismiss-btn" onClick={() => dismissNotification(n.id)}>Dismiss</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeView === 'calendar' ? (
        <div className="calendar-main-grid">
          {/* Left Side: Calendar Control Interface */}
          <div className="calendar-card glass">
            <div className="calendar-controller">
              <h2 className="current-month-label">
                {MONTH_NAMES[currentMonth]} {currentYear}
              </h2>
              <div className="controller-btns">
                <button className="nav-btn" onClick={prevMonth} aria-label="Previous Month">
                  <ChevronLeft size={20} />
                </button>
                <button className="nav-btn" onClick={nextMonth} aria-label="Next Month">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Filter options bar */}
            <div className="calendar-filters">
              <button
                className={`filter-pill ${filterType === 'All' ? 'active' : ''}`}
                onClick={() => setFilterType('All')}
              >
                All Events
              </button>
              <button
                className={`filter-pill deadline ${filterType === 'Deadline' ? 'active' : ''}`}
                onClick={() => setFilterType('Deadline')}
              >
                Deadlines
              </button>
              <button
                className={`filter-pill drive ${filterType === 'Drive' ? 'active' : ''}`}
                onClick={() => setFilterType('Drive')}
              >
                Visits/Drives
              </button>
            </div>

            <div className="days-label-row">
              {DAY_NAMES.map((d) => (
                <div key={d} className="day-name-cell">
                  {d}
                </div>
              ))}
            </div>

            <div className="days-grid">
              {calendarDays.map((dateStr, index) => {
                if (!dateStr) {
                  return <div key={`empty-${index}`} className="day-cell empty"></div>;
                }

                const dayNum = parseInt(dateStr.split('-')[2]);
                const dateEvents = MOCK_EVENTS.filter(
                  (e) => e.date === dateStr && (filterType === 'All' || e.type === filterType)
                );
                const isSelected = dateStr === selectedDate;
                const hasEvents = dateEvents.length > 0;

                return (
                  <div
                    key={dateStr}
                    className={`day-cell ${isSelected ? 'selected' : ''} ${hasEvents ? 'has-events' : ''}`}
                    onClick={() => setSelectedDate(dateStr)}
                  >
                    <span className="day-number">{dayNum}</span>
                    {hasEvents && (
                      <div className="event-dots-container">
                        {dateEvents.map((e) => (
                          <span
                            key={e.id}
                            className={`event-dot ${e.type.toLowerCase()}`}
                            title={`${e.company} - ${e.type}`}
                          ></span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Selected Day Events & Upcoming Companies Panel */}
          <div className="calendar-info-panel">
            <div className="selected-day-card glass">
              <h3 className="section-title">
                Schedule for {selectedDate ? new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Selected Day'}
              </h3>

              {eventsForSelectedDate.length > 0 ? (
                <div className="day-events-list">
                  {eventsForSelectedDate.map((event) => (
                    <div key={event.id} className={`day-event-item ${event.type.toLowerCase()}`}>
                      <div className="event-item-header">
                        <span className="company-info-tag">
                          <strong>{event.company}</strong> ({event.role})
                        </span>
                        <span className={`event-type-badge ${event.type.toLowerCase()}`}>
                          {event.type}
                        </span>
                      </div>
                      <p className="event-item-desc">{event.description}</p>
                      <div className="event-requirements">
                        <span>💼 {event.package}</span>
                        <span>🎓 {event.cgpa}</span>
                      </div>
                      <div className="event-branches">
                        <span>Branches: {event.branches.join(', ')}</span>
                      </div>
                      {event.type === 'Deadline' && (
                        <button
                          className={`apply-now-btn ${appliedJobs.includes(event.id) ? 'applied' : ''}`}
                          onClick={() => handleApply(event.id, event.company)}
                          disabled={appliedJobs.includes(event.id)}
                        >
                          {appliedJobs.includes(event.id) ? (
                            <>
                              <CheckCircle size={16} /> Applied
                            </>
                          ) : (
                            'Apply Now'
                          )}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-events-placeholder">
                  <AlertCircle size={32} />
                  <p>No placement drives or application deadlines scheduled on this date.</p>
                </div>
              )}
            </div>

            {/* Quick List: Upcoming Drives & Deadlines */}
            <div className="upcoming-summary-card glass">
              <h3 className="section-title">Upcoming Company Visits</h3>
              <div className="upcoming-companies-timeline">
                {MOCK_EVENTS.filter((e) => e.type === 'Drive').slice(0, 4).map((company) => (
                  <div key={company.id} className="upcoming-timeline-item">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <div className="timeline-company-title">
                        <strong>{company.company}</strong>
                        <span className="timeline-package">{company.package}</span>
                      </div>
                      <div className="timeline-role">{company.role}</div>
                      <div className="timeline-meta">
                        <span className="meta-icon-text">
                          <Clock size={12} /> Drive: {new Date(company.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                        <span className="meta-icon-text">
                          <Award size={12} /> Min CGPA: {company.cgpa.split(' ')[0]}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Phase 8B: Schedule List View */
        <div className="schedules-dashboard-grid">
          {/* Column 1: Registration Deadlines */}
          <div className="schedule-column-card glass">
            <h2 className="column-title deadlines">
              <span className="indicator-bar deadlines"></span>
              Registration Deadlines
            </h2>
            <div className="schedule-items-list">
              {MOCK_SCHEDULES.deadlines.map((item) => (
                <div key={item.id} className="schedule-detail-card deadline">
                  <div className="card-top-row">
                    <span className="schedule-company-logo">💼</span>
                    <div className="company-and-role">
                      <h4>{item.company}</h4>
                      <p>{item.role}</p>
                    </div>
                  </div>
                  <div className="card-metrics-row">
                    <span className="metric-tag">📦 {item.package}</span>
                    <span className="metric-tag">🎓 Min {item.cgpa}</span>
                  </div>
                  <div className="card-time-row">
                    <Clock size={14} />
                    <span>Closes: {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {item.time}</span>
                  </div>
                  <button
                    className={`schedule-action-btn ${registeredDeadlines.includes(item.id) ? 'registered' : ''}`}
                    onClick={() => handleRegisterDeadline(item.id, item.company)}
                    disabled={registeredDeadlines.includes(item.id)}
                  >
                    {registeredDeadlines.includes(item.id) ? (
                      <>
                        <CheckCircle size={14} /> Registered
                      </>
                    ) : (
                      'Apply Drive'
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Test Dates */}
          <div className="schedule-column-card glass">
            <h2 className="column-title tests">
              <span className="indicator-bar tests"></span>
              Test Dates & OAs
            </h2>
            <div className="schedule-items-list">
              {MOCK_SCHEDULES.tests.map((item) => (
                <div key={item.id} className="schedule-detail-card test">
                  <div className="card-top-row">
                    <span className="schedule-company-logo">📝</span>
                    <div className="company-and-role">
                      <h4>{item.company}</h4>
                      <p>{item.testName}</p>
                    </div>
                  </div>
                  <div className="card-metadata-list">
                    <div className="metadata-line">
                      <span>💻 Platform:</span>
                      <strong>{item.platform}</strong>
                    </div>
                    <div className="metadata-line">
                      <span>⏱️ Duration:</span>
                      <strong>{item.duration}</strong>
                    </div>
                  </div>
                  <div className="card-time-row highlight">
                    <Clock size={14} />
                    <span>Starts: {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {item.time}</span>
                  </div>
                  <div className="schedule-status-row">
                    <span className={`status-pill ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                    <button className="schedule-action-btn prepare" onClick={() => alert(`Starting preparation tracker for ${item.company} Assessment...`)}>
                      Prepare
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Interview Dates */}
          <div className="schedule-column-card glass">
            <h2 className="column-title interviews">
              <span className="indicator-bar interviews"></span>
              Interview Schedules
            </h2>
            <div className="schedule-items-list">
              {MOCK_SCHEDULES.interviews.map((item) => (
                <div key={item.id} className="schedule-detail-card interview">
                  <div className="card-top-row">
                    <span className="schedule-company-logo">🤝</span>
                    <div className="company-and-role">
                      <h4>{item.company}</h4>
                      <p>{item.round}</p>
                    </div>
                  </div>
                  <div className="card-metadata-list">
                    <div className="metadata-line">
                      <span>👤 Interviewer:</span>
                      <strong>{item.interviewer}</strong>
                    </div>
                    <div className="metadata-line">
                      <span>🎥 Mode:</span>
                      <strong>{item.mode}</strong>
                    </div>
                  </div>
                  <div className="card-time-row highlight">
                    <Clock size={14} />
                    <span>Date: {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {item.time}</span>
                  </div>
                  <div className="schedule-action-row">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="join-btn"
                    >
                      Join Meeting <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarPage;
