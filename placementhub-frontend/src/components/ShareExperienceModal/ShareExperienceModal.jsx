import React, { useState } from 'react';
import { X, Send, Award, Building2, User, FileText, CheckCircle2 } from 'lucide-react';
import './ShareExperienceModal.css';

const ShareExperienceModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    companyName: '',
    role: '',
    verdict: 'Offered',
    difficulty: 'Medium',
    cgpa: '8.5',
    experience: '',
    studentTips: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.companyName || !formData.role || !formData.experience) {
      alert('Please fill out the Company Name, Role, and Detailed Experience.');
      return;
    }

    setLoading(true);
    try {
      await onSubmit(formData);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="share-exp-overlay">
      <div className="share-exp-modal glass fade-in">
        <div className="share-exp-header">
          <div>
            <h2>Share Your Interview Experience</h2>
            <p>Help your fellow students prepare and succeed in target company placement drives.</p>
          </div>
          <button type="button" className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {success ? (
          <div className="share-exp-success">
            <CheckCircle2 size={48} color="var(--success, #10b981)" />
            <h3>Experience Submitted Successfully!</h3>
            <p>Your interview experience has been recorded and published to the community.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="share-exp-form">
            <div className="form-row-2">
              <div className="form-group">
                <label><User size={14} /> Your Name</label>
                <input
                  type="text"
                  name="studentName"
                  placeholder="e.g. Rahul Verma"
                  value={formData.studentName}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label><Award size={14} /> CGPA</label>
                <input
                  type="text"
                  name="cgpa"
                  placeholder="e.g. 8.75"
                  value={formData.cgpa}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label><Building2 size={14} /> Company Name *</label>
                <input
                  type="text"
                  name="companyName"
                  placeholder="e.g. Google, Microsoft, Amazon"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Job Role / Designation *</label>
                <input
                  type="text"
                  name="role"
                  placeholder="e.g. Software Development Engineer"
                  value={formData.role}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>Verdict / Outcome</label>
                <select name="verdict" value={formData.verdict} onChange={handleChange}>
                  <option value="Offered">Offered / Selected</option>
                  <option value="Rejected">Rejected</option>
                  <option value="In Process">In Process</option>
                </select>
              </div>
              <div className="form-group">
                <label>Overall Difficulty</label>
                <select name="difficulty" value={formData.difficulty} onChange={handleChange}>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label><FileText size={14} /> Detailed Interview Journey & Rounds *</label>
              <textarea
                name="experience"
                rows={5}
                placeholder="Describe each round (OA, Technical 1, Technical 2, HR), key topics asked, and your experience..."
                value={formData.experience}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Tips & Preparation Strategy</label>
              <input
                type="text"
                name="studentTips"
                placeholder="e.g. Focus heavily on Trees & Graphs; revise OS threading concepts."
                value={formData.studentTips}
                onChange={handleChange}
              />
            </div>

            <div className="share-exp-footer">
              <button type="button" className="btn-cancel" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-submit" disabled={loading}>
                <Send size={16} />
                {loading ? 'Submitting...' : 'Share Experience'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ShareExperienceModal;
