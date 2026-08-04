import React, { useState, useEffect, useContext, useMemo } from 'react';
import {
  Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus,
  Clock, MapPin, Building2, FileSpreadsheet, Trash2, Edit3, Eye
} from 'lucide-react';
import { AdminContext } from '../../../../context/AdminContext';
import { useNotification } from '../../../../context/NotificationContext';
import { Button, Modal } from '../../../../components';
import { EventFormModal } from '../../components/EventFormModal';
import { EventDetailsModal } from '../../components/EventDetailsModal';
import {
  getEvents,
  addEvent,
  updateEvent,
  deleteEvent
} from '../../../../services/calendarService';
import './Calendar.css';

export const Calendar = () => {
  const { setActivePageTitle } = useContext(AdminContext);
  const { addNotification } = useNotification();

  const [events, setEvents] = useState([]);

  // Current viewed month state (defaulting to August 2026 for demo data)
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1)); // August 2026

  // Modals state
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [detailEvent, setDetailEvent] = useState(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState(null);

  useEffect(() => {
    setActivePageTitle('Placement Drive Calendar');
    fetchEvents();
  }, [setActivePageTitle]);

  const fetchEvents = async () => {
    try {
      const data = await getEvents();
      setEvents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching events:', error);
      setEvents([]);
    }
  };

  // Calendar Math Helpers
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-indexed

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0 (Sun) to 6 (Sat)

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date(2026, 7, 1)); // Reset to Aug 2026
  };

  // Build grid day cells
  const calendarCells = useMemo(() => {
    const cells = [];
    const prevMonthDays = new Date(year, month, 0).getDate();

    // Previous month filler days
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const dayNum = prevMonthDays - i;
      cells.push({
        dayNum,
        isOtherMonth: true,
        dateStr: `${year}-${String(month).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`
      });
    }

    // Current month days
    const todayStr = '2026-08-14'; // Demo active today reference
    for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
      cells.push({
        dayNum,
        isOtherMonth: false,
        isToday: dateStr === todayStr,
        dateStr
      });
    }

    // Next month filler days (fill up to 35 or 42 cells)
    const remaining = (7 - (cells.length % 7)) % 7;
    for (let dayNum = 1; dayNum <= remaining; dayNum++) {
      cells.push({
        dayNum,
        isOtherMonth: true,
        dateStr: `${year}-${String(month + 2).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`
      });
    }

    return cells;
  }, [year, month, daysInMonth, firstDayOfWeek]);

  // Event Handlers
  const handleOpenAdd = () => {
    setSelectedEvent(null);
    setIsAddEditOpen(true);
  };

  const handleOpenEdit = (evt) => {
    setSelectedEvent(evt);
    setIsAddEditOpen(true);
  };

  const handleOpenDetails = (evt) => {
    setDetailEvent(evt);
    setIsDetailsOpen(true);
  };

  const handleOpenDelete = (evt) => {
    setEventToDelete(evt);
    setIsDeleteOpen(true);
  };

  const handleSaveEvent = (formData) => {
    if (selectedEvent) {
      updateEvent(selectedEvent.id, formData);
      addNotification(`Updated event ${formData.title}`, 'success');
    } else {
      addEvent(formData);
      addNotification(`Scheduled new event ${formData.title}`, 'success');
    }
    fetchEvents();
  };

  const handleConfirmDelete = () => {
    if (!eventToDelete) return;
    deleteEvent(eventToDelete.id);
    addNotification(`Deleted calendar event ${eventToDelete.title}`, 'info');
    setIsDeleteOpen(false);
    setEventToDelete(null);
    fetchEvents();
  };

  // Export CSV
  const handleExportCSV = () => {
    if (events.length === 0) {
      addNotification('No events to export.', 'warning');
      return;
    }
    const headers = 'ID,Title,Company,Category,Date,Time,Location\n';
    const rows = events
      .map(
        (e) =>
          `"${e.id}","${e.title}","${e.company || ''}","${e.type}","${e.date}","${e.time || ''}","${e.location || ''}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `placement_calendar_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addNotification(`Exported ${events.length} calendar events to CSV`, 'info');
  };

  return (
    <div className="calendar-page">
      {/* Header */}
      <div className="calendar-header">
        <div className="calendar-header-title">
          <h2>Placement Drive Calendar</h2>
          <p>Schedule, track, and manage company drive dates, PPT sessions, and registration deadlines.</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="secondary" leftIcon={<FileSpreadsheet size={16} />} onClick={handleExportCSV}>
            Export Schedule
          </Button>
          <Button variant="primary" leftIcon={<Plus size={16} />} onClick={handleOpenAdd}>
            Schedule Event
          </Button>
        </div>
      </div>

      {/* Main Grid + Sidebar Layout */}
      <div className="calendar-layout-grid">
        {/* Calendar Box */}
        <div>
          {/* Nav Control Bar */}
          <div className="cal-nav-bar">
            <div className="cal-month-title">
              {monthNames[month]} {year}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Button variant="secondary" size="sm" onClick={handleToday}>
                Today
              </Button>
              <Button variant="secondary" size="sm" onClick={handlePrevMonth}>
                <ChevronLeft size={16} />
              </Button>
              <Button variant="secondary" size="sm" onClick={handleNextMonth}>
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>

          {/* Grid Table Matrix */}
          <div className="cal-grid-wrapper">
            <div className="cal-day-names-row">
              <div>Sun</div>
              <div>Mon</div>
              <div>Tue</div>
              <div>Wed</div>
              <div>Thu</div>
              <div>Fri</div>
              <div>Sat</div>
            </div>

            <div className="cal-days-grid">
              {calendarCells.map((cell, idx) => {
                const cellEvents = events.filter((e) => e.date === cell.dateStr);

                return (
                  <div
                    key={idx}
                    className={`cal-day-cell ${cell.isOtherMonth ? 'other-month' : ''} ${cell.isToday ? 'today' : ''}`}
                  >
                    <div className="cal-day-num">{cell.dayNum}</div>

                    {cellEvents.map((evt) => (
                      <div
                        key={evt.id}
                        className="cal-event-chip"
                        style={{ backgroundColor: evt.color || 'var(--primary)' }}
                        onClick={() => handleOpenDetails(evt)}
                        title={`${evt.title} (${evt.time || ''})`}
                      >
                        {evt.title}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Upcoming Events Sidebar */}
        <div className="upcoming-timeline-card">
          <div className="upcoming-timeline-header">
            <Clock size={18} style={{ color: 'var(--primary)' }} />
            Upcoming Events Timeline
          </div>

          <div className="upcoming-events-list">
            {events.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                No events scheduled.
              </div>
            ) : (
              events
                .sort((a, b) => new Date(a.date) - new Date(b.date))
                .slice(0, 5)
                .map((evt) => (
                  <div key={evt.id} className="upcoming-event-item" onClick={() => handleOpenDetails(evt)}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span className="drive-badge badge-active" style={{ fontSize: '0.6875rem' }}>
                        {evt.type}
                      </span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)' }}>
                        {evt.date}
                      </span>
                    </div>

                    <strong style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>{evt.title}</strong>

                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MapPin size={11} /> {evt.location || 'TBA'}
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>

      {/* Add / Edit Event Modal */}
      {isAddEditOpen && (
        <EventFormModal
          isOpen={isAddEditOpen}
          onClose={() => setIsAddEditOpen(false)}
          onSubmit={handleSaveEvent}
          initialData={selectedEvent}
        />
      )}

      {/* View Event Details Modal */}
      {isDetailsOpen && (
        <EventDetailsModal
          isOpen={isDetailsOpen}
          onClose={() => setIsDetailsOpen(false)}
          event={detailEvent}
          onEdit={handleOpenEdit}
          onDelete={handleOpenDelete}
        />
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteOpen && (
        <Modal
          isOpen={isDeleteOpen}
          onClose={() => setIsDeleteOpen(false)}
          title="Delete Calendar Event"
          size="sm"
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsDeleteOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" leftIcon={<Trash2 size={16} />} onClick={handleConfirmDelete}>
                Delete Event
              </Button>
            </>
          }
        >
          <div style={{ padding: '0.5rem 0', color: 'var(--text-primary)', fontSize: '0.875rem' }}>
            Are you sure you want to delete the event <strong>{eventToDelete?.title}</strong>?
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Calendar;
