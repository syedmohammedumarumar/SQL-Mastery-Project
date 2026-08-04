import React, { useState, useEffect } from 'react';
import { HelpCircle, Clock, Award, Plus, X, Save } from 'lucide-react';
import { Modal, Input, Select, Button } from '../../../components';
import './LMSModal.css';

const categoryOptions = [
  { value: 'General Aptitude', label: 'General Aptitude & Reasoning' },
  { value: 'Company Specific', label: 'Company Specific Mock Test' },
  { value: 'Core Computer Science', label: 'Core CS (DBMS, OS, Networks)' },
  { value: 'Coding Assessment', label: 'Data Structures & Algorithms Test' },
];

const difficultyOptions = [
  { value: 'Easy', label: 'Easy Level' },
  { value: 'Medium', label: 'Medium Level' },
  { value: 'Hard', label: 'Hard / Advanced Level' },
];

const statusOptions = [
  { value: 'Active', label: 'Active (Available for Students)' },
  { value: 'Inactive', label: 'Inactive / Archived' },
];

export const MockTestModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const isEdit = Boolean(initialData);

  const [formData, setFormData] = useState({
    title: '',
    category: 'General Aptitude',
    durationMinutes: '60',
    passingMarks: '70',
    difficulty: 'Medium',
    status: 'Active',
    questions: []
  });

  const [qText, setQText] = useState('');
  const [opt0, setOpt0] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');
  const [opt3, setOpt3] = useState('');
  const [correctIdx, setCorrectIdx] = useState('0');

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        category: initialData.category || 'General Aptitude',
        durationMinutes: initialData.durationMinutes ? String(initialData.durationMinutes) : '60',
        passingMarks: initialData.passingMarks ? String(initialData.passingMarks) : '70',
        difficulty: initialData.difficulty || 'Medium',
        status: initialData.status || 'Active',
        questions: Array.isArray(initialData.questions) ? initialData.questions : []
      });
    } else {
      setFormData({
        title: '',
        category: 'General Aptitude',
        durationMinutes: '60',
        passingMarks: '70',
        difficulty: 'Medium',
        status: 'Active',
        questions: []
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleAddQuestion = (e) => {
    e.preventDefault();
    if (!qText.trim() || !opt0.trim() || !opt1.trim()) {
      alert('Question text and at least 2 options are required.');
      return;
    }
    const newQ = {
      id: Date.now(),
      text: qText.trim(),
      options: [opt0.trim(), opt1.trim(), opt2.trim() || 'Option 3', opt3.trim() || 'Option 4'],
      correct: parseInt(correctIdx, 10)
    };
    setFormData((prev) => ({ ...prev, questions: [...prev.questions, newQ] }));
    setQText('');
    setOpt0('');
    setOpt1('');
    setOpt2('');
    setOpt3('');
  };

  const handleRemoveQuestion = (id) => {
    setFormData((prev) => ({ ...prev, questions: prev.questions.filter((q) => q.id !== id) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('Mock Test title is required.');
      return;
    }
    onSubmit({
      ...formData,
      durationMinutes: parseInt(formData.durationMinutes, 10) || 60,
      passingMarks: parseInt(formData.passingMarks, 10) || 70,
      totalQuestions: formData.questions.length
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? `Edit Mock Test — ${initialData?.title}` : 'Configure New Mock Assessment Test'}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={handleSubmit}>
            {isEdit ? 'Save Changes' : 'Publish Mock Test'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="lms-modal-body">
        <Input
          label="Test Title *"
          placeholder="e.g. Amazon Technical Assessment 1"
          leftIcon={<HelpCircle size={16} />}
          value={formData.title}
          onChange={handleChange('title')}
          required
        />

        <div className="lms-form-grid-3">
          <Select
            label="Category"
            options={categoryOptions}
            value={formData.category}
            onChange={handleChange('category')}
          />
          <Input
            label="Time Limit (Minutes)"
            type="number"
            placeholder="60"
            leftIcon={<Clock size={16} />}
            value={formData.durationMinutes}
            onChange={handleChange('durationMinutes')}
          />
          <Input
            label="Passing Cutoff (%)"
            type="number"
            placeholder="70"
            leftIcon={<Award size={16} />}
            value={formData.passingMarks}
            onChange={handleChange('passingMarks')}
          />
        </div>

        <div className="lms-form-grid-2">
          <Select
            label="Difficulty Level"
            options={difficultyOptions}
            value={formData.difficulty}
            onChange={handleChange('difficulty')}
          />
          <Select
            label="Test Status"
            options={statusOptions}
            value={formData.status}
            onChange={handleChange('status')}
          />
        </div>

        {/* Question Builder */}
        <div style={{ borderTop: '1px dashed var(--border-color)', paddingTop: '1rem', marginTop: '0.5rem' }}>
          <label style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: '0.5rem' }}>
            Add Multiple Choice Questions ({formData.questions.length} Added)
          </label>

          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <Input
              placeholder="Question statement (e.g. What is the time complexity of binary search?)..."
              value={qText}
              onChange={(e) => setQText(e.target.value)}
            />

            <div className="lms-form-grid-2">
              <Input placeholder="Option A" value={opt0} onChange={(e) => setOpt0(e.target.value)} />
              <Input placeholder="Option B" value={opt1} onChange={(e) => setOpt1(e.target.value)} />
              <Input placeholder="Option C" value={opt2} onChange={(e) => setOpt2(e.target.value)} />
              <Input placeholder="Option D" value={opt3} onChange={(e) => setOpt3(e.target.value)} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8125rem' }}>
                <span>Correct Option:</span>
                <select
                  value={correctIdx}
                  onChange={(e) => setCorrectIdx(e.target.value)}
                  style={{ padding: '0.35rem 0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                >
                  <option value="0">Option A</option>
                  <option value="1">Option B</option>
                  <option value="2">Option C</option>
                  <option value="3">Option D</option>
                </select>
              </div>

              <Button type="button" variant="secondary" size="sm" leftIcon={<Plus size={14} />} onClick={handleAddQuestion}>
                Add Question
              </Button>
            </div>
          </div>

          {/* List of Added Questions */}
          <div style={{ marginTop: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {formData.questions.map((q, idx) => (
              <div key={q.id || idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', fontSize: '0.8125rem' }}>
                <div>
                  <strong>Q{idx + 1}:</strong> {q.text} <span style={{ color: 'var(--success)', marginLeft: '0.5rem' }}>(Ans: {q.options[q.correct]})</span>
                </div>
                <button type="button" onClick={() => handleRemoveQuestion(q.id)} style={{ cursor: 'pointer', border: 'none', background: 'none', color: 'var(--danger)' }}>
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default MockTestModal;
