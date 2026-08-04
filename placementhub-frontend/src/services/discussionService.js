import api from './api';

export const discussionService = {
  getDiscussions: async () => {
    try {
      const response = await api.get('/discussions');
      if (response.data && response.data.data && response.data.data.content) {
        const apiQuestions = response.data.data.content.map(q => ({
          id: q.id,
          title: q.title,
          content: q.content,
          category: q.category || 'General',
          author: q.authorName || 'Student',
          upvotes: q.upvotesCount || 0,
          upvoted: q.upvotedByCurrentUser || false,
          answers: q.answers ? q.answers.map(a => ({
            id: a.id,
            author: a.authorName || 'Student',
            content: a.content,
            upvotes: a.upvotesCount || 0,
            date: a.createdAt ? a.createdAt.substring(0, 10) : 'Today'
          })) : []
        }));
        if (apiQuestions.length > 0) {
          return apiQuestions;
        }
      }
    } catch (error) {
      console.warn('Backend discussion API fallback:', error.message);
    }
    const data = localStorage.getItem('questions');
    return data ? JSON.parse(data) : [];
  },

  createQuestion: async (questionData) => {
    try {
      const response = await api.post('/discussions', questionData);
      return response.data;
    } catch (error) {
      console.warn('Backend create question error:', error.message);
      return null;
    }
  },

  postAnswer: async (questionId, content) => {
    try {
      const response = await api.post(`/discussions/${questionId}/answers`, { content });
      return response.data;
    } catch (error) {
      console.warn('Backend post answer error:', error.message);
      return null;
    }
  },

  toggleUpvote: async (questionId) => {
    try {
      const response = await api.post(`/discussions/${questionId}/upvote`);
      return response.data;
    } catch (error) {
      console.warn('Backend upvote error:', error.message);
      return null;
    }
  },

  saveDiscussions: async (questions) => {
    localStorage.setItem('questions', JSON.stringify(questions));
    return questions;
  }
};

export default discussionService;
