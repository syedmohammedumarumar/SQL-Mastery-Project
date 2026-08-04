import api from './api';

// Initial Mock Data for Learning Management System

const INITIAL_ROADMAPS = [
  {
    id: 'ROAD-101',
    title: 'Data Structures & Algorithms Masterclass',
    category: 'Beginner Roadmap',
    targetAudience: 'All Engineering Students (Batch 2026)',
    durationWeeks: 12,
    totalModules: 8,
    status: 'Published',
    description: 'Complete step-by-step roadmap from Arrays and Strings to Dynamic Programming, Graphs, and Advanced Problem Solving.',
    modules: [
      'Arrays, Strings & Two Pointers',
      'LinkedLists, Stacks & Queues',
      'Recursion & Backtracking',
      'Trees, Binary Search Trees & Heaps',
      'Graphs, BFS & DFS Traversals',
      'Dynamic Programming & Greedy Algorithms'
    ],
    icon: 'Code'
  },
  {
    id: 'ROAD-102',
    title: 'Amazon SDE Interview Preparation Guide',
    category: 'Company Roadmap',
    targetAudience: 'Amazon Applicants',
    durationWeeks: 6,
    totalModules: 5,
    status: 'Published',
    description: 'Focused preparation path covering Amazon Leadership Principles, System Design patterns, and top tagged LeetCode questions.',
    modules: [
      '14 Amazon Leadership Principles Behavioral Questions',
      'High Frequency Amazon Coding Questions',
      'Object-Oriented Design (OOD) for Amazon',
      'System Design Basics (Scalability & Caching)'
    ],
    icon: 'Briefcase'
  },
  {
    id: 'ROAD-103',
    title: 'Full Stack Web Development (MERN)',
    category: 'Skill Roadmap',
    targetAudience: 'CSE / IT / ECE Students',
    durationWeeks: 10,
    totalModules: 7,
    status: 'Published',
    description: 'Build production-ready web applications using HTML5, CSS3, React, Node.js, Express, and MongoDB.',
    modules: [
      'Modern JavaScript (ES6+)',
      'React Components, State & Hooks',
      'Node.js & Express RESTful API Development',
      'MongoDB & Mongoose Data Modeling',
      'Authentication (JWT & Cookies)',
      'Deployment on Vercel & AWS EC2'
    ],
    icon: 'Globe'
  },
  {
    id: 'ROAD-104',
    title: 'Google SDE-1 Coding & System Design',
    category: 'Company Roadmap',
    targetAudience: 'Google Applicants',
    durationWeeks: 8,
    totalModules: 6,
    status: 'Draft',
    description: 'Rigorous problem solving curriculum tailored for Google coding rounds and Google System Architecture basics.',
    modules: [
      'Advanced Graph Algorithms & Shortest Path',
      'Segment Trees & Trie Data Structures',
      'System Design for Massive Scale',
      'Mock Technical Round Simulations'
    ],
    icon: 'Sparkles'
  }
];

const INITIAL_RESOURCES = [
  {
    id: 'RES-201',
    title: 'Ultimate DSA Sheet (450 Curated Problems)',
    type: 'PDF Notes',
    category: 'Data Structures',
    accessLevel: 'Free',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    downloadCount: 840,
    uploadedDate: '2026-07-01'
  },
  {
    id: 'RES-202',
    title: 'System Design Interview Cheatsheet & Diagram Notes',
    type: 'PDF Notes',
    category: 'System Design',
    accessLevel: 'Free',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    downloadCount: 620,
    uploadedDate: '2026-07-05'
  },
  {
    id: 'RES-203',
    title: 'Top 50 Behavioral & HR Interview Questions & STAR Framework Answers',
    type: 'Document',
    category: 'HR Interview',
    accessLevel: 'Free',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    downloadCount: 950,
    uploadedDate: '2026-07-10'
  },
  {
    id: 'RES-204',
    title: 'React & Frontend Architecture Video Lecture Series',
    type: 'Video Tutorial',
    category: 'Web Development',
    accessLevel: 'Free',
    fileUrl: 'https://youtube.com',
    downloadCount: 410,
    uploadedDate: '2026-07-12'
  }
];

const INITIAL_MOCK_TESTS = [
  {
    id: 'TEST-301',
    title: 'Aptitude & Technical Screening Test 1',
    category: 'General Aptitude',
    durationMinutes: 60,
    totalQuestions: 30,
    passingMarks: 70,
    status: 'Active',
    difficulty: 'Medium',
    questions: [
      { id: 1, text: 'What is the worst-case time complexity of QuickSort?', options: ['O(N)', 'O(N log N)', 'O(N^2)', 'O(1)'], correct: 2 },
      { id: 2, text: 'Which data structure uses LIFO (Last In First Out)?', options: ['Queue', 'Stack', 'Tree', 'Graph'], correct: 1 }
    ]
  },
  {
    id: 'TEST-302',
    title: 'Amazon Coding & Work Simulation Mock Test',
    category: 'Company Specific',
    durationMinutes: 90,
    totalQuestions: 20,
    passingMarks: 75,
    status: 'Active',
    difficulty: 'Hard',
    questions: [
      { id: 1, text: 'In AWS S3, what does S3 stand for?', options: ['Simple Storage Service', 'Super Speed Storage', 'System Storage Solutions', 'Simple Security Service'], correct: 0 }
    ]
  },
  {
    id: 'TEST-303',
    title: 'DBMS & SQL Query Assessment',
    category: 'Core Computer Science',
    durationMinutes: 45,
    totalQuestions: 25,
    passingMarks: 60,
    status: 'Active',
    difficulty: 'Easy',
    questions: [
      { id: 1, text: 'Which SQL clause is used to filter group results?', options: ['WHERE', 'HAVING', 'ORDER BY', 'GROUP BY'], correct: 1 }
    ]
  }
];

const STORAGE_KEYS = {
  ROADMAPS: 'placementhub_admin_roadmaps',
  RESOURCES: 'placementhub_admin_resources',
  MOCK_TESTS: 'placementhub_admin_mock_tests'
};

// ── 1. Roadmaps CRUD ─────────────────────────────────────────
export const getRoadmaps = async () => {
  try {
    const response = await api.get('/roadmaps');
    if (response.data && response.data.data && response.data.data.content) {
      const items = response.data.data.content.map(r => ({
        id: r.id,
        title: r.title,
        category: r.category || 'General',
        targetAudience: 'All Engineering Students',
        durationWeeks: r.durationWeeks || 8,
        totalModules: r.topicCount || 6,
        status: r.isActive ? 'Published' : 'Draft',
        description: r.description || '',
        modules: [],
        icon: 'Code'
      }));
      if (items.length > 0) {
        localStorage.setItem(STORAGE_KEYS.ROADMAPS, JSON.stringify(items));
        return items;
      }
    }
  } catch (error) {
    console.warn('Backend roadmaps API fallback:', error.message);
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ROADMAPS);
    let stored = raw ? JSON.parse(raw) : [];
    const existingIds = new Set(stored.map(r => String(r.id)));
    const missing = INITIAL_ROADMAPS.filter(r => !existingIds.has(String(r.id)));
    if (missing.length > 0) {
      stored = [...stored, ...missing];
      localStorage.setItem(STORAGE_KEYS.ROADMAPS, JSON.stringify(stored));
    }
    return stored;
  } catch (err) {
    return INITIAL_ROADMAPS;
  }
};

export const saveRoadmaps = (items) => {
  localStorage.setItem(STORAGE_KEYS.ROADMAPS, JSON.stringify(items));
};

export const addRoadmap = async (data) => {
  try {
    const response = await api.post('/roadmaps', data);
    if (response.data && response.data.data) return response.data.data;
  } catch (error) {
    console.warn('Backend add roadmap error, using local:', error.message);
  }
  const list = await getRoadmaps();
  const newItem = {
    ...data,
    id: `ROAD-${Date.now().toString().slice(-4)}`,
    status: data.status || 'Published',
    totalModules: Array.isArray(data.modules) ? data.modules.length : 4
  };
  saveRoadmaps([newItem, ...list]);
  return newItem;
};

export const updateRoadmap = async (id, updatedFields) => {
  const list = await getRoadmaps();
  const index = list.findIndex((r) => r.id === id || r.id === parseInt(id));
  if (index === -1) return null;
  list[index] = { ...list[index], ...updatedFields };
  saveRoadmaps(list);
  return list[index];
};

export const deleteRoadmap = async (id) => {
  const list = await getRoadmaps();
  saveRoadmaps(list.filter((r) => r.id !== id));
  return true;
};

// ── 2. Resources CRUD ────────────────────────────────────────
export const getResources = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RESOURCES);
    let stored = raw ? JSON.parse(raw) : [];
    const existingIds = new Set(stored.map(r => String(r.id)));
    const missing = INITIAL_RESOURCES.filter(r => !existingIds.has(String(r.id)));
    if (missing.length > 0) {
      stored = [...stored, ...missing];
      localStorage.setItem(STORAGE_KEYS.RESOURCES, JSON.stringify(stored));
    }
    return stored;
  } catch (err) {
    return INITIAL_RESOURCES;
  }
};

export const saveResources = (items) => {
  localStorage.setItem(STORAGE_KEYS.RESOURCES, JSON.stringify(items));
};

export const addResource = (data) => {
  const list = getResources();
  const newItem = {
    ...data,
    id: `RES-${Date.now().toString().slice(-4)}`,
    downloadCount: 0,
    uploadedDate: new Date().toISOString().split('T')[0]
  };
  saveResources([newItem, ...list]);
  return newItem;
};

export const updateResource = (id, updatedFields) => {
  const list = getResources();
  const index = list.findIndex((r) => r.id === id);
  if (index === -1) return null;
  list[index] = { ...list[index], ...updatedFields };
  saveResources(list);
  return list[index];
};

export const deleteResource = (id) => {
  const list = getResources();
  saveResources(list.filter((r) => r.id !== id));
  return true;
};

// ── 3. Mock Tests CRUD ───────────────────────────────────────
export const getMockTests = async () => {
  try {
    const response = await api.get('/mocktests');
    if (response.data && response.data.data && response.data.data.content) {
      const items = response.data.data.content.map(t => ({
        id: t.id,
        title: t.title,
        category: t.category || 'DSA',
        durationMinutes: t.durationMinutes || 60,
        totalQuestions: t.questionCount || 20,
        status: t.isActive ? 'Active' : 'Inactive',
        questions: []
      }));
      if (items.length > 0) {
        localStorage.setItem(STORAGE_KEYS.MOCK_TESTS, JSON.stringify(items));
        return items;
      }
    }
  } catch (error) {
    console.warn('Backend mock tests API fallback:', error.message);
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MOCK_TESTS);
    let stored = raw ? JSON.parse(raw) : [];
    const existingIds = new Set(stored.map(t => String(t.id)));
    const missing = INITIAL_MOCK_TESTS.filter(t => !existingIds.has(String(t.id)));
    if (missing.length > 0) {
      stored = [...stored, ...missing];
      localStorage.setItem(STORAGE_KEYS.MOCK_TESTS, JSON.stringify(stored));
    }
    return stored;
  } catch (err) {
    return INITIAL_MOCK_TESTS;
  }
};

export const saveMockTests = (items) => {
  localStorage.setItem(STORAGE_KEYS.MOCK_TESTS, JSON.stringify(items));
};

export const addMockTest = async (data) => {
  try {
    const response = await api.post('/mocktests', data);
    if (response.data && response.data.data) return response.data.data;
  } catch (error) {
    console.warn('Backend add mock test error, using local:', error.message);
  }
  const list = await getMockTests();
  const newItem = {
    ...data,
    id: `TEST-${Date.now().toString().slice(-4)}`,
    status: data.status || 'Active',
    questions: data.questions || []
  };
  saveMockTests([newItem, ...list]);
  return newItem;
};

export const updateMockTest = async (id, updatedFields) => {
  const list = await getMockTests();
  const index = list.findIndex((t) => t.id === id || t.id === parseInt(id));
  if (index === -1) return null;
  list[index] = { ...list[index], ...updatedFields };
  saveMockTests(list);
  return list[index];
};

export const deleteMockTest = async (id) => {
  const list = await getMockTests();
  saveMockTests(list.filter((t) => t.id !== id));
  return true;
};
