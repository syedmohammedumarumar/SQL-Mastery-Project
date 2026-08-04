import api from './api';

// Initial Mock Data for Interview Experience Management

const INITIAL_EXPERIENCES = [
  {
    id: 'EXP-101',
    studentName: 'Aarav Sharma',
    usn: '1PH22CS001',
    company: 'Google Inc.',
    role: 'Software Development Engineer (SDE-1)',
    verdict: 'Selected / Offer Received',
    difficulty: 'Hard',
    status: 'Approved',
    submittedDate: '2026-07-15',
    technicalQuestions: [
      'Find the median of two sorted arrays in logarithmic time complexity O(log(min(N, M))).',
      'Design a distributed rate limiter using Redis token bucket algorithm.',
      'Explain garbage collection in Java JVM and difference between G1 garbage collector and ZGC.'
    ],
    codingQuestions: [
      'LeetCode 4: Median of Two Sorted Arrays',
      'LeetCode 124: Binary Tree Maximum Path Sum'
    ],
    hrQuestions: [
      'Tell me about a time when you faced a technical conflict in a team project and how you resolved it.',
      'Why Google? Which Google Cloud service interests you the most?'
    ],
    tips: 'Focus heavily on dynamic programming and graph algorithms. Write clean code and explain your thought process out loud to the interviewer.'
  },
  {
    id: 'EXP-102',
    studentName: 'Rohan Mehta',
    usn: '1PH22IT042',
    company: 'Microsoft',
    role: 'Software Engineer',
    verdict: 'Selected / Offer Received',
    difficulty: 'Medium',
    status: 'Approved',
    submittedDate: '2026-07-16',
    technicalQuestions: [
      'Construct a Binary Tree from Preorder and Inorder Traversal.',
      'Explain Deadlock conditions in Operating Systems and how to prevent them.',
      'Difference between Process and Thread, and Virtual Memory management.'
    ],
    codingQuestions: [
      'LeetCode 105: Construct Binary Tree from Preorder and Inorder Traversal',
      'LeetCode 200: Number of Islands'
    ],
    hrQuestions: [
      'Describe a project where you took initiative outside of your course curriculum.',
      'Where do you see yourself in 3 years at Microsoft?'
    ],
    tips: 'Brush up CS fundamentals (OS, DBMS, Networks) thoroughly for Microsoft rounds.'
  },
  {
    id: 'EXP-103',
    studentName: 'Sneha Reddy',
    usn: '1PH22CS089',
    company: 'Amazon',
    role: 'SDE-1',
    verdict: 'Selected / Offer Received',
    difficulty: 'Hard',
    status: 'Approved',
    submittedDate: '2026-07-12',
    technicalQuestions: [
      'Given an array of integers representing house values, return the maximum money you can rob without alerting neighbors.',
      'System Design: Design an LRU Cache with O(1) get and put operations.'
    ],
    codingQuestions: [
      'LeetCode 198: House Robber',
      'LeetCode 146: LRU Cache'
    ],
    hrQuestions: [
      'Amazon Leadership Principle: Have Backbone; Disagree and Commit — Give a real example from your college project.',
      'Customer Obsession: How did you design a user interface keeping end users in mind?'
    ],
    tips: 'Prepare 2-3 stories for EVERY Amazon Leadership Principle using the STAR format (Situation, Task, Action, Result).'
  },
  {
    id: 'EXP-104',
    studentName: 'Priya Nair',
    usn: '1PH22EC018',
    company: 'Qualcomm',
    role: 'Hardware Engineer',
    verdict: 'Rejected at Round 2',
    difficulty: 'Medium',
    status: 'Pending Review',
    submittedDate: '2026-07-02',
    technicalQuestions: [
      'Write C code to check if a machine is Little Endian or Big Endian.',
      'Implement a circular queue using C array pointers.',
      'Explain setup time and hold time violations in digital flip-flops.'
    ],
    codingQuestions: [
      'C Pointer manipulation & Bitwise Operations'
    ],
    hrQuestions: [
      'Why Qualcomm over pure software companies?'
    ],
    tips: 'Revise C pointers, volatile keyword, bit manipulation, and digital electronics concepts.'
  }
];

const STORAGE_KEY = 'placementhub_shared_experiences';

export const getExperiences = async () => {
  try {
    const response = await api.get('/interview-experiences');
    if (response.data && response.data.data && response.data.data.content) {
      const items = response.data.data.content.map(e => ({
        id: e.id,
        studentName: e.studentName || 'Student',
        usn: e.usn || '',
        company: e.companyName,
        role: e.role,
        verdict: e.overallResult || 'Selected',
        difficulty: e.difficulty || 'Medium',
        status: e.status || 'Approved',
        submittedDate: e.createdAt ? e.createdAt.substring(0, 10) : new Date().toISOString().substring(0, 10),
        technicalQuestions: [],
        codingQuestions: [],
        hrQuestions: [],
        tips: e.summary || ''
      }));
      if (items.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        return items;
      }
    }
  } catch (error) {
    console.warn('Backend experiences API fallback:', error.message);
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    let stored = raw ? JSON.parse(raw) : [];
    const existingIds = new Set(stored.map(e => String(e.id)));
    const missing = INITIAL_EXPERIENCES.filter(e => !existingIds.has(String(e.id)));
    if (missing.length > 0) {
      stored = [...stored, ...missing];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    }
    return stored;
  } catch (err) {
    return INITIAL_EXPERIENCES;
  }
};

export const saveExperiences = (experiences) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(experiences));
};

export const addExperience = async (data) => {
  try {
    const response = await api.post('/interview-experiences', data);
    if (response.data && response.data.data) return response.data.data;
  } catch (error) {
    console.warn('Backend add experience error, using local:', error.message);
  }
  const list = await getExperiences();
  const newItem = {
    ...data,
    id: `EXP-${Date.now().toString().slice(-4)}`,
    status: data.status || 'Pending Review',
    submittedDate: new Date().toISOString().split('T')[0],
    technicalQuestions: Array.isArray(data.technicalQuestions) ? data.technicalQuestions : [],
    codingQuestions: Array.isArray(data.codingQuestions) ? data.codingQuestions : [],
    hrQuestions: Array.isArray(data.hrQuestions) ? data.hrQuestions : []
  };
  saveExperiences([newItem, ...list]);
  return newItem;
};

export const updateExperience = async (id, updatedFields) => {
  const list = await getExperiences();
  const index = list.findIndex((e) => e.id === id || e.id === parseInt(id));
  if (index === -1) return null;
  list[index] = { ...list[index], ...updatedFields };
  saveExperiences(list);
  return list[index];
};

export const deleteExperience = async (id) => {
  try {
    await api.delete(`/interview-experiences/${id}`);
    return true;
  } catch (error) {
    console.warn('Backend delete experience error, using local:', error.message);
  }
  const list = await getExperiences();
  saveExperiences(list.filter((e) => e.id !== id));
  return true;
};

export const updateModerationStatus = async (id, newStatus) => {
  return updateExperience(id, { status: newStatus });
};
