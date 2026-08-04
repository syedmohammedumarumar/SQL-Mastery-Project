import React, { useState } from 'react';
import {
  MessageSquare, User, Pin, CheckCircle2, AlertTriangle, Send,
  ThumbsUp, Calendar, ShieldCheck
} from 'lucide-react';
import { Modal, Input, Button } from '../../../components';
import './DiscussionDetailsModal.css';

export const DiscussionDetailsModal = ({
  isOpen,
  onClose,
  discussion,
  onModerationChange,
  onAddReply
}) => {
  const [replyInput, setReplyInput] = useState('');

  if (!discussion) return null;

  const handlePostReply = (e) => {
    e.preventDefault();
    if (!replyInput.trim()) return;
    onAddReply(discussion.id, replyInput.trim());
    setReplyInput('');
  };

  const statusCls =
    discussion.status === 'Approved' ? 'badge-active' :
    discussion.status === 'Pending Review' ? 'badge-upcoming' : 'badge-closing';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Discussion Thread & Student Replies"
      size="lg"
      footer={
        <>
          <div style={{ display: 'flex', gap: '0.5rem', marginRight: 'auto' }}>
            <Button
              variant={discussion.status === 'Approved' ? 'success' : 'secondary'}
              size="sm"
              leftIcon={<CheckCircle2 size={14} />}
              onClick={() => onModerationChange(discussion.id, 'Approved')}
            >
              Approve
            </Button>
            <Button
              variant={discussion.status === 'Flagged' ? 'danger' : 'secondary'}
              size="sm"
              leftIcon={<AlertTriangle size={14} />}
              onClick={() => onModerationChange(discussion.id, 'Flagged')}
            >
              Flag Post
            </Button>
          </div>

          <Button variant="secondary" onClick={onClose}>
            Close Window
          </Button>
        </>
      }
    >
      <div className="disc-details-wrapper">
        {/* Thread Header */}
        <div className="disc-details-hero">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className={`drive-badge ${statusCls}`}>{discussion.status}</span>
              {discussion.isPinned && (
                <span className="drive-badge badge-active" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                  <Pin size={11} /> Pinned
                </span>
              )}
              <span className="skill-chip">{discussion.category}</span>
            </div>

            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Posted: {discussion.postedDate}
            </div>
          </div>

          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            {discussion.title}
          </h3>

          <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <User size={14} /> <strong>{discussion.author}</strong> ({discussion.usn})
          </div>

          <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)', lineHeight: 1.6, marginTop: '0.5rem' }}>
            {discussion.content}
          </p>
        </div>

        {/* Post Official Admin Reply Form */}
        <form onSubmit={handlePostReply} style={{ display: 'flex', gap: '0.5rem' }}>
          <Input
            placeholder="Write official Placement Cell response to this thread..."
            value={replyInput}
            onChange={(e) => setReplyInput(e.target.value)}
          />
          <Button type="submit" variant="primary" leftIcon={<Send size={15} />}>
            Reply
          </Button>
        </form>

        {/* Thread Replies List */}
        <div>
          <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <MessageSquare size={16} style={{ color: 'var(--primary)' }} />
            Replies & Responses ({discussion.replies?.length || 0})
          </div>

          <div className="disc-replies-list">
            {!discussion.replies || discussion.replies.length === 0 ? (
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', textAlign: 'center', padding: '1rem' }}>
                No replies posted yet. Be the first to answer!
              </div>
            ) : (
              discussion.replies.map((reply, idx) => (
                <div key={reply.id || idx} className={`disc-reply-item ${reply.role === 'Admin' ? 'admin-reply' : ''}`}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8125rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      {reply.role === 'Admin' && <ShieldCheck size={14} style={{ color: 'var(--primary)' }} />}
                      <strong>{reply.author}</strong>
                      {reply.role === 'Admin' && <span className="drive-badge badge-active" style={{ fontSize: '0.6875rem' }}>Official Admin</span>}
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{reply.date}</span>
                  </div>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                    {reply.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default DiscussionDetailsModal;
