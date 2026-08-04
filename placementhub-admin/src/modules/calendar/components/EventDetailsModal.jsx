import React from 'react';
import { Calendar, Clock, MapPin, Building2, Tag, Edit3, Trash2 } from 'lucide-react';
import { Modal, Button } from '../../../components';
import './EventDetailsModal.css';

export const EventDetailsModal = ({ isOpen, onClose, event, onEdit, onDelete }) => {
  if (!event) return null;

  const typeCls =
    event.type === 'Placement Drive' ? 'badge-active' :
    event.type === 'Pre-Placement Talk' ? 'badge-upcoming' :
    event.type === 'Registration Deadline' ? 'badge-closing' : 'badge-upcoming';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Placement Calendar Event Details"
      size="md"
      footer={
        <>
          <Button variant="secondary" leftIcon={<Edit3 size={15} />} onClick={() => { onClose(); onEdit(event); }}>
            Edit Event
          </Button>
          <Button variant="danger" leftIcon={<Trash2 size={15} />} onClick={() => { onClose(); onDelete(event); }}>
            Delete Event
          </Button>
          <Button variant="primary" onClick={onClose}>
            Close
          </Button>
        </>
      }
    >
      <div className="cal-details-wrapper">
        <div className="cal-details-hero" style={{ borderLeftColor: event.color || 'var(--primary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
            <span className={`drive-badge ${typeCls}`}>{event.type}</span>
            {event.company && (
              <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--primary)' }}>
                <Building2 size={14} inline /> {event.company}
              </span>
            )}
          </div>

          <h3 className="cal-details-title">{event.title}</h3>

          <div className="cal-details-meta-row">
            <span><Calendar size={14} inline /> Date: <strong>{event.date}</strong></span>
            <span>•</span>
            <span><Clock size={14} inline /> {event.time}</span>
          </div>

          {event.location && (
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}>
              <MapPin size={14} style={{ color: 'var(--primary)' }} /> Venue / Link: <strong>{event.location}</strong>
            </div>
          )}
        </div>

        {/* Target Depts */}
        <div className="student-info-box">
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.375rem' }}>
            Target Eligible Departments
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {event.depts && event.depts.map((dept, i) => (
              <span key={i} className="skill-chip">{dept}</span>
            ))}
          </div>
        </div>

        {/* Description */}
        {event.description && (
          <div className="student-info-box">
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
              Event Description & Requirements
            </span>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {event.description}
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default EventDetailsModal;
