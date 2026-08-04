import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './AskQuestionPage.css';
import { Send } from 'lucide-react';

// Helper to interact with localStorage
const loadQuestions = () => {
  const data = localStorage.getItem('questions');
  return data ? JSON.parse(data) : [];
};

const saveQuestions = (questions) => {
  localStorage.setItem('questions', JSON.stringify(questions));
};

const AskQuestionPage = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    const questions = loadQuestions();
    const newQuestion = {
      id: Date.now(),
      title: title.trim(),
      body: body.trim(),
      author: 'Current User',
      postedAt: new Date().toISOString().split('T')[0],
      upvotes: 0,
    };
    const updated = [newQuestion, ...questions];
    saveQuestions(updated);
    navigate('/questions');
  };

  return (
    <div className="ask-question-page fade-in glass">
      <h2 className="page-title">Ask a New Question</h2>
      <form className="question-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Question title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Describe your question in detail..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />
        <button type="submit" className="send-btn">
          <Send size={16} /> Submit Question
        </button>
      </form>
      <Link to="/questions" className="back-link">&larr; Back to Questions</Link>
    </div>
  );
};

export default AskQuestionPage;
