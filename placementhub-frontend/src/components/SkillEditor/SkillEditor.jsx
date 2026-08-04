import React, { useState } from 'react';
import './SkillEditor.css';
import { Plus, X } from 'lucide-react';

const SkillEditor = ({ skills = [], onChange }) => {
  const [newSkill, setNewSkill] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = newSkill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      onChange([...skills, trimmed]);
      setNewSkill('');
    }
  };

  const handleRemove = (skillToRemove) => {
    onChange(skills.filter(s => s !== skillToRemove));
  };

  return (
    <div className="skill-editor glass">
      <h3>Skills</h3>
      <form onSubmit={handleAdd} className="skill-input-form">
        <input
          type="text"
          placeholder="Add a skill..."
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
        />
        <button type="submit" aria-label="Add skill">
          <Plus size={18} />
        </button>
      </form>
      <div className="skills-list">
        {skills.map((skill) => (
          <span key={skill} className="skill-tag">
            {skill}
            <button type="button" onClick={() => handleRemove(skill)} aria-label={`Remove ${skill}`}>
              <X size={14} />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillEditor;
