import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LoadingSpinner from './LoadingSpinner';
import './MyQuestionsPage.css';
import { ArrowRight, ThumbsUp } from 'lucide-react';

const loadQuestions = () => {
  try {
    const data = localStorage.getItem('questions');
    if (!data) return [];
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to load questions in MyQuestionsPage:", error);
    return [];
  }
};

const saveQuestions = (questions) => {
  localStorage.setItem('questions', JSON.stringify(questions));
};

const MyQuestionsPage = () => {
// Removed stray import inside component
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuestions(loadQuestions());
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Removed duplicate effect

  const handleUpvote = (id) => {
    const updated = questions.map((q) =>
      q.id === id ? { ...q, upvotes: (q.upvotes || 0) + 1 } : q
    );
    setQuestions(updated);
    saveQuestions(updated);
  };

  const goToDetails = (id) => {
    navigate(`/questions/${id}`);
  };

  return (
    <div className="my-questions-page fade-in glass">
      <h2 className="page-title">My Questions</h2>
      {loading ? (
        <LoadingSpinner />
      ) : questions.length === 0 ? (
        <p className="empty-state">You haven't asked any questions yet.</p>
      ) : (
        <ul className="questions-list">
          {questions.map((q) => (
            <li key={q.id} className="question-item glass">
              <div className="question-info" onClick={() => goToDetails(q.id)}>
                <h3 className="question-title">{q.title}</h3>
                <p className="question-meta">{q.author} • {q.postedAt}</p>
              </div>
              <div className="question-actions">
                <button
                  className="upvote-btn"
                  onClick={() => handleUpvote(q.id)}
                  aria-label={`Upvote question ${q.title}`}
                >
                  <ThumbsUp size={14} /> {q.upvotes || 0}
                </button>
                <Link
                  to={`/questions/${q.id}`}
                  className="details-link"
                  aria-label={`View details of ${q.title}`}
                >
                  <ArrowRight size={14} /> Details
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyQuestionsPage;
