import React, { useState, useEffect } from 'react';
import { Clock, Play, RefreshCw, X, ChevronRight } from 'lucide-react';
import roadmapService from '../../services/roadmapService';
import './MockTestView.css';

const MockTestView = () => {
  const [mockTests, setMockTests] = useState([]);
  const [selectedTest, setSelectedTest] = useState(null);
  const [showInstructionsModal, setShowInstructionsModal] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);

  useEffect(() => {
    const fetchTests = async () => {
      const data = await roadmapService.getMockTests();
      setMockTests(data);
    };
    fetchTests();
  }, []);

  const handleOpenInstructions = (test) => {
    setSelectedTest(test);
    setShowInstructionsModal(true);
  };

  const handleStartQuiz = () => {
    setShowInstructionsModal(false);
    setActiveQuiz(selectedTest);
    setCurrentQuestionIdx(0);
    setUserAnswers({});
    setQuizResult(null);
  };

  const handleSelectOption = (questionId, optionIdx) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    let correctCount = 0;
    const totalQuestions = activeQuiz.questions.length;

    activeQuiz.questions.forEach((q) => {
      const selected = userAnswers[q.id];
      if (selected === q.correctIndex) {
        score += Math.round(activeQuiz.totalMarks / totalQuestions);
        correctCount += 1;
      }
    });

    const passed = score >= activeQuiz.passScore;
    const resultObj = {
      score,
      maxScore: activeQuiz.totalMarks,
      correctCount,
      totalQuestions,
      passed,
      percentage: Math.round((score / activeQuiz.totalMarks) * 100)
    };

    roadmapService.saveTestResult(activeQuiz.id, resultObj);
    setQuizResult(resultObj);
    setActiveQuiz(null);
  };

  return (
    <div className="mocktests-container fade-in">
      {/* 1. Test Listing Grid */}
      {!activeQuiz && !quizResult && (
        <div className="tests-grid">
          {mockTests.map((test) => (
            <div key={test.id} className="mock-test-card">
              <div>
                <span className="test-badge">{test.category}</span>
                <h3 className="test-title">{test.title}</h3>
                <p className="test-desc">{test.description}</p>
                <div className="test-meta-bar">
                  <span>⏱️ {test.durationMinutes} mins</span>
                  <span>❓ {test.totalQuestions} questions</span>
                  <span>🎯 {test.totalMarks} marks</span>
                </div>
              </div>

              <button
                className="start-test-btn"
                onClick={() => handleOpenInstructions(test)}
              >
                <Play size={16} fill="white" />
                Start Test
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 2. Test Instructions Modal */}
      {showInstructionsModal && selectedTest && (
        <div className="modal-overlay">
          <div className="modal-content-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '800' }}>{selectedTest.title}</h2>
              <button
                onClick={() => setShowInstructionsModal(false)}
                style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ background: 'rgba(30, 41, 59, 0.5)', padding: '1rem', borderRadius: '0.85rem', marginBottom: '1.5rem', fontSize: '0.9rem', color: '#94a3b8', lineHeight: '1.6' }}>
              <h4 style={{ color: '#f8fafc', fontWeight: '700', marginBottom: '0.5rem' }}>Test Instructions:</h4>
              <ul style={{ paddingLeft: '1.2rem' }}>
                <li>Time duration: <strong>{selectedTest.durationMinutes} minutes</strong>.</li>
                <li>Total Questions: <strong>{selectedTest.totalQuestions} Questions</strong>.</li>
                <li>Passing Score threshold: <strong>{selectedTest.passScore} Marks</strong>.</li>
                <li>Do not refresh or close browser during active assessment.</li>
              </ul>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowInstructionsModal(false)}
                style={{ padding: '0.65rem 1.2rem', borderRadius: '0.65rem', background: 'rgba(255, 255, 255, 0.08)', color: '#cbd5e1', border: 'none', fontWeight: '600', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                onClick={handleStartQuiz}
                className="start-test-btn"
                style={{ width: 'auto', padding: '0.65rem 1.5rem' }}
              >
                Begin Assessment Now
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Live Quiz Runner Screen */}
      {activeQuiz && (
        <div className="quiz-runner-card">
          <div className="quiz-header-bar">
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#f8fafc' }}>{activeQuiz.title}</h3>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                Question {currentQuestionIdx + 1} of {activeQuiz.questions.length}
              </div>
            </div>

            <div className="timer-badge">
              <Clock size={16} />
              <span>{activeQuiz.durationMinutes}:00</span>
            </div>
          </div>

          {/* Active Question */}
          {activeQuiz.questions[currentQuestionIdx] && (
            <div>
              <h4 style={{ fontSize: '1.15rem', color: '#f1f5f9', lineHeight: '1.5', fontWeight: '600' }}>
                {currentQuestionIdx + 1}. {activeQuiz.questions[currentQuestionIdx].question}
              </h4>

              <div className="options-group">
                {activeQuiz.questions[currentQuestionIdx].options.map((opt, oIdx) => {
                  const qId = activeQuiz.questions[currentQuestionIdx].id;
                  const isSelected = userAnswers[qId] === oIdx;

                  return (
                    <button
                      key={oIdx}
                      className={`quiz-option-btn ${isSelected ? 'selected' : ''}`}
                      onClick={() => handleSelectOption(qId, oIdx)}
                    >
                      <strong>{String.fromCharCode(65 + oIdx)}.</strong> {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1.25rem' }}>
            <button
              disabled={currentQuestionIdx === 0}
              onClick={() => setCurrentQuestionIdx(prev => prev - 1)}
              style={{ padding: '0.65rem 1.25rem', borderRadius: '0.65rem', background: 'rgba(255, 255, 255, 0.08)', color: '#cbd5e1', border: 'none', fontWeight: '600', cursor: currentQuestionIdx === 0 ? 'not-allowed' : 'pointer', opacity: currentQuestionIdx === 0 ? 0.5 : 1 }}
            >
              Previous
            </button>

            {currentQuestionIdx < activeQuiz.questions.length - 1 ? (
              <button
                onClick={() => setCurrentQuestionIdx(prev => prev + 1)}
                className="start-test-btn"
                style={{ width: 'auto', padding: '0.65rem 1.5rem' }}
              >
                Next Question
                <ChevronRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                style={{ padding: '0.65rem 1.5rem', borderRadius: '0.65rem', background: '#22c55e', color: 'white', border: 'none', fontWeight: '800', cursor: 'pointer' }}
              >
                Submit Test
              </button>
            )}
          </div>
        </div>
      )}

      {/* 4. Result Score UI Screen */}
      {quizResult && (
        <div className="result-card fade-in">
          <div className="score-circle">
            <span className="score-val">{quizResult.score}</span>
            <span className="score-total">/ {quizResult.maxScore}</span>
          </div>

          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: quizResult.passed ? '#4ade80' : '#f87171', marginBottom: '0.5rem' }}>
            {quizResult.passed ? '🎉 Congratulations! You Passed!' : '⚠️ Test Completed — Practice More'}
          </h2>
          <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
            You answered {quizResult.correctCount} of {quizResult.totalQuestions} questions correctly ({quizResult.percentage}% accuracy).
          </p>

          <button
            onClick={() => setQuizResult(null)}
            className="start-test-btn"
            style={{ width: 'auto', margin: '0 auto', padding: '0.75rem 2rem' }}
          >
            <RefreshCw size={16} />
            Back to All Tests
          </button>
        </div>
      )}
    </div>
  );
};

export default MockTestView;
