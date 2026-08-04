// QuestionDetailsPage.jsx
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import './QuestionDetailsPage.css';
import { ArrowRight, MessageCircle, Send, ThumbsUp } from 'lucide-react';

// Load question from localStorage
const loadQuestion = (id) => {
  try {
    const data = localStorage.getItem('questions');
    if (!data) return null;
    const questions = JSON.parse(data);
    if (!Array.isArray(questions)) return null;
    return questions.find((q) => q.id === Number(id)) || null;
  } catch (error) {
    console.error("Failed to load question in QuestionDetailsPage:", error);
    return null;
  }
};

const mockAnswers = [
  {
    id: 101,
    author: 'John Smith',
    body: 'Add keywords like Docker, AWS, CI/CD in the experience section. Also include a projects subsection with relevant cloud deployments.',
    upvotes: 12,
    comments: [
      { id: 1001, author: 'Alice', body: 'Great point! Also mention Terraform if you have infrastructure as code experience.' },
    ],
  },
  {
    id: 102,
    author: 'Emily Zhang',
    body: 'Consider a summary at the top that lists the technologies you work with. ATS parsers give higher weight to the summary.',
    upvotes: 8,
    comments: [],
  },
];

const loadAnswers = (questionId) => {
  try {
    const data = localStorage.getItem(`answers_${questionId}`);
    if (!data) {
      localStorage.setItem(`answers_${questionId}`, JSON.stringify(mockAnswers));
      return mockAnswers;
    }
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : mockAnswers;
  } catch (error) {
    console.error("Failed to load answers:", error);
    return mockAnswers;
  }
};

const saveAnswers = (questionId, answersList) => {
  try {
    localStorage.setItem(`answers_${questionId}`, JSON.stringify(answersList));
  } catch (error) {
    console.error("Failed to save answers:", error);
  }
};

const incrementQuestionCommentsCount = (questionId) => {
  try {
    const data = localStorage.getItem('questions');
    if (data) {
      const questions = JSON.parse(data);
      if (Array.isArray(questions)) {
        const updated = questions.map(q => 
          q.id === Number(questionId) 
            ? { ...q, commentsCount: (q.commentsCount || 0) + 1 } 
            : q
        );
        localStorage.setItem('questions', JSON.stringify(updated));
      }
    }
  } catch (e) {
    console.error(e);
  }
};

const QuestionDetailsPage = () => {
  const { id } = useParams();
  const [question] = useState(() => loadQuestion(id));
  const [answers, setAnswers] = useState(() => loadAnswers(id));
  const [newAnswer, setNewAnswer] = useState('');

  const handleAddAnswer = () => {
    if (!newAnswer.trim()) return;
    const nextId = answers.length > 0 ? Math.max(...answers.map(a => a.id)) + 1 : 101;
    const added = {
      id: nextId,
      author: 'Current User',
      body: newAnswer,
      upvotes: 0,
      comments: [],
    };
    const updated = [added, ...answers];
    setAnswers(updated);
    saveAnswers(id, updated);
    incrementQuestionCommentsCount(id);
    setNewAnswer('');
  };

  const handleUpvote = answerId => {
    const updated = answers.map(a => (a.id === answerId ? { ...a, upvotes: a.upvotes + 1 } : a));
    setAnswers(updated);
    saveAnswers(id, updated);
  };

  const handleAddComment = (answerId, commentText) => {
    if (!commentText.trim()) return;
    const updated = answers.map(a =>
      a.id === answerId
        ? {
            ...a,
            comments: [
              ...a.comments,
              {
                id: Date.now(),
                author: 'Current User',
                body: commentText,
              },
            ],
          }
        : a
    );
    setAnswers(updated);
    saveAnswers(id, updated);
  };

  return (
    <div className="question-details-page fade-in">
        <section className="question-card glass">
          <h2 className="question-title">{question?.title || 'Question not found'}</h2>
          <p className="question-body">{question?.body || ''}</p>
          <div className="question-meta">
            <span>Asked by {question?.author || ''}</span>
            <span>{question?.postedAt || ''}</span>
          </div>
        </section>

      {/* Answer submission */}
      <section className="answer-input glass">
        <textarea
          placeholder="Write your answer..."
          value={newAnswer}
          onChange={e => setNewAnswer(e.target.value)}
        />
        <button className="send-btn" onClick={handleAddAnswer}>
          <Send size={16} /> Send Answer
        </button>
      </section>

      {/* Answers list */}
      <section className="answers-list">
        {answers.map(answer => (
          <AnswerCard key={answer.id} answer={answer} onUpvote={handleUpvote} onAddComment={handleAddComment} />
        ))}
      </section>
    </div>
  );
};

const AnswerCard = ({ answer, onUpvote, onAddComment }) => {
  const [commentText, setCommentText] = useState('');

  const submitComment = () => {
    onAddComment(answer.id, commentText);
    setCommentText('');
  };

  return (
    <div className="answer-card glass">
      <div className="answer-header">
        <strong>{answer.author}</strong>
        <button className="upvote-btn" onClick={() => onUpvote(answer.id)}>
          <ThumbsUp size={14} /> {answer.upvotes}
        </button>
      </div>
      <p className="answer-body">{answer.body}</p>
      <div className="comments-section">
        {answer.comments.map(c => (
          <div key={c.id} className="comment-item">
            <MessageCircle size={12} /> <strong>{c.author}:</strong> {c.body}
          </div>
        ))}
        <div className="comment-input">
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={e => setCommentText(e.target.value)}
          />
          <button className="comment-send" onClick={submitComment}>
            <Send size={12} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuestionDetailsPage;
