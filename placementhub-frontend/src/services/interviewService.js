import api from './api';

const MOCK_EXPERIENCES = [
  {
    id: 1,
    studentName: 'Rahul Sharma',
    companyName: 'Google',
    role: 'Software Development Engineer (SDE)',
    verdict: 'Selected',
    difficulty: 'Hard',
    experience:
      'The interview process was rigorous but well-structured. It began with an online coding assessment containing 2 medium-hard DSA problems on arrays and dynamic programming. After clearing the assessment, I had 3 technical interview rounds. Round 1 focused on graph algorithms (Dijkstra and BFS variants). Round 2 was a combination of dynamic programming and trie data structure implementation. Round 3 involved a high-level system design discussion for a URL shortener along with behavioural Googleyness questions. Overall, standard LeetCode hard preparation and clear articulation of time/space complexity were critical to securing the offer.',
    offerDetails: '45 LPA (Base: 22 LPA + Stocks + Joining Bonus)',
    rounds: [
      {
        roundNumber: 1,
        title: 'Online Coding Assessment',
        type: 'Online Test',
        duration: '90 mins',
        topics: ['Arrays', 'Dynamic Programming', 'Sliding Window'],
        summary:
          'Solved 2 problems on Google hiring portal. Problem 1 was a sliding window maximum variant; Problem 2 required 2D DP for grid path optimization.',
        keyQuestions: [
          'Given an array of integers, find the maximum sum subarray of size K with all unique elements.',
          'Minimum cost to traverse a grid with dynamic obstacle costs using DP.'
        ]
      },
      {
        roundNumber: 2,
        title: 'Technical Round 1 — Graphs & Data Structures',
        type: 'Technical Interview',
        duration: '45 mins',
        topics: ['Graphs', 'BFS/DFS', 'Heap'],
        summary:
          'Detailed discussion on graph traversal and priority queues. The interviewer asked follow-up optimization questions on space complexity.',
        keyQuestions: [
          'Find the shortest path in a weighted grid where edges change dynamically based on time steps.',
          'How would you implement a Min-Heap from scratch in C++?'
        ]
      },
      {
        roundNumber: 3,
        title: 'Technical Round 2 — System Design & Googleyness',
        type: 'System Design & Fit',
        duration: '60 mins',
        topics: ['System Design', 'Caching', 'Behavioral'],
        summary:
          'Designed a scalable URL Shortening service (like bit.ly) focusing on database choices, hash generation, and Redis caching layers. Ended with STAR-based behavioral questions.',
        keyQuestions: [
          'Design bit.ly: How do you handle 100M daily active URL redirects?',
          'Tell me about a time you had a technical disagreement with a team member and how you resolved it.'
        ]
      }
    ],
    studentTips: [
      'Focus heavily on Graph algorithms (Tarjan, Dijkstra) and Dynamic Programming on trees/grids.',
      'Always speak out loud while solving. Googlers care about your thought process more than getting the syntax 100% right on the first try.',
      'Master Big-O space and time complexity trade-offs for every data structure you use.'
    ]
  },
  {
    id: 2,
    studentName: 'Priya Ananth',
    companyName: 'Microsoft',
    role: 'Software Engineer',
    verdict: 'Selected',
    difficulty: 'Medium',
    experience:
      'My Microsoft interview experience was very positive and candidate-friendly. The process started with an online assessment on Codility (3 questions in 90 mins). Following that, I was invited to 3 rounds of virtual onsite interviews. The first round covered string manipulation and binary tree traversals. The second round focused on linked lists, stacks, and OOP design. The final round was with a Principal Engineering Manager who asked deep questions about my final year project, operating system concepts (threading vs process, deadlock), and behavioral questions.',
    offerDetails: '43 LPA (Base: 18 LPA + RSUs + Performance Bonus)',
    rounds: [
      {
        roundNumber: 1,
        title: 'Codility Online Test',
        type: 'Online Test',
        duration: '90 mins',
        topics: ['Strings', 'HashMap', 'Sorting'],
        summary:
          '3 coding questions of medium difficulty. Clean code and handling edge cases (null inputs, integer overflows) were evaluated automatically.',
        keyQuestions: [
          'Find the longest semi-alternating substring with no 3 consecutive identical characters.',
          'Reorganize string such that no two adjacent characters are identical.'
        ]
      },
      {
        roundNumber: 2,
        title: 'Technical Round 1 — Data Structures',
        type: 'Technical Interview',
        duration: '45 mins',
        topics: ['Binary Trees', 'Recursion'],
        summary:
          'In-depth discussion on binary tree traversals and lowest common ancestor algorithm.',
        keyQuestions: [
          'Find Lowest Common Ancestor (LCA) in a Binary Tree (not BST).',
          'Serialize and Deserialize a Binary Tree.'
        ]
      },
      {
        roundNumber: 3,
        title: 'AA Round (As Appropriated / Managerial)',
        type: 'Managerial & Deep Tech',
        duration: '60 mins',
        topics: ['OS Concepts', 'Project Deep Dive', 'Culture Fit'],
        summary:
          'Detailed walkthrough of my cloud-based microservices project. Tested knowledge on OS threading, race conditions, and DB indexing.',
        keyQuestions: [
          'Explain how virtual memory and page tables work in Linux.',
          'Why did you choose PostgreSQL over MongoDB for your project?'
        ]
      }
    ],
    studentTips: [
      'Practice standard Microsoft questions on LeetCode tagged for Microsoft.',
      'Revise CS fundamentals: Operating Systems, DBMS indexing, and Networking (TCP/UDP, HTTP headers).',
      'Be genuine in the AA round — managers look for curiosity, humility, and willingness to learn.'
    ]
  }
];

const STORAGE_KEY = 'placementhub_shared_experiences';

const getStoredExperiences = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    let stored = raw ? JSON.parse(raw) : [];
    const existingIds = new Set(stored.map((e) => String(e.id)));
    const missing = MOCK_EXPERIENCES.map((m) => ({ ...m, status: 'Approved' })).filter((e) => !existingIds.has(String(e.id)));
    if (missing.length > 0) {
      stored = [...stored, ...missing];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    }
    return stored;
  } catch (err) {
    return MOCK_EXPERIENCES;
  }
};

export const interviewService = {
  getExperiences: async (filters = {}) => {
    try {
      const response = await api.get('/interview-experiences', { params: filters });
      if (response.data && response.data.data && response.data.data.content) {
        const apiExperiences = response.data.data.content.map(e => ({
          id: e.id,
          studentName: e.studentName || 'Student',
          companyName: e.companyName,
          role: e.role,
          verdict: e.overallResult || 'Selected',
          difficulty: e.difficulty || 'Medium',
          status: e.status || 'Approved',
          experience: e.summary,
          offerDetails: e.packageOffered ? `${e.packageOffered} LPA` : 'Offer Details Available',
          rounds: e.roundDetailsJson ? JSON.parse(e.roundDetailsJson) : []
        }));
        if (apiExperiences.length > 0) {
          return apiExperiences.filter(e => e.status === 'Approved' || e.isMySubmission || (e.studentName && e.studentName.includes('You')));
        }
      }
    } catch (error) {
      console.warn('Backend interview experiences API fallback:', error.message);
    }

    let allList = getStoredExperiences();

    // Filter to ONLY show Approved posts to all students, OR Pending posts if created by this student ("You")
    let filtered = allList.filter(
      (e) =>
        e.status === 'Approved' ||
        e.isMySubmission ||
        (e.studentName && e.studentName.includes('You'))
    );

    if (filters.search) {
      const q = filters.search.toLowerCase();
      filtered = filtered.filter(
        (e) =>
          (e.studentName && e.studentName.toLowerCase().includes(q)) ||
          (e.companyName && e.companyName.toLowerCase().includes(q)) ||
          (e.role && e.role.toLowerCase().includes(q)) ||
          (e.experience && e.experience.toLowerCase().includes(q))
      );
    }

    if (filters.company && filters.company !== 'All') {
      filtered = filtered.filter((e) => e.companyName === filters.company);
    }

    if (filters.verdict && filters.verdict !== 'All') {
      filtered = filtered.filter((e) => e.verdict === filters.verdict);
    }

    if (filters.difficulty && filters.difficulty !== 'All') {
      filtered = filtered.filter((e) => e.difficulty === filters.difficulty);
    }

    return filtered;
  },

  getExperienceById: async (id) => {
    try {
      const response = await api.get(`/interview-experiences/${id}`);
      if (response.data && response.data.data) {
        const e = response.data.data;
        return {
          id: e.id,
          studentName: e.studentName || 'Student',
          companyName: e.companyName,
          role: e.role,
          verdict: e.overallResult || 'Selected',
          difficulty: e.difficulty || 'Medium',
          status: e.status || 'Approved',
          experience: e.summary,
          offerDetails: e.packageOffered ? `${e.packageOffered} LPA` : 'Offer Details Available',
          rounds: e.roundDetailsJson ? JSON.parse(e.roundDetailsJson) : []
        };
      }
    } catch (error) {
      console.warn('Backend interview experience details API fallback:', error.message);
    }

    const allExps = getStoredExperiences();
    const exp = allExps.find((e) => String(e.id) === String(id));
    return exp || null;
  },

  createExperience: async (data) => {
    const newExp = {
      id: Date.now(),
      studentName: data.studentName || 'You (Student)',
      avatar: '🎓',
      companyName: data.companyName,
      company: data.companyName,
      role: data.role,
      verdict: data.verdict || 'Selected',
      difficulty: data.difficulty || 'Medium',
      cgpa: data.cgpa || '8.5',
      status: 'Pending Review',
      isMySubmission: true,
      submittedDate: new Date().toISOString().split('T')[0],
      date: new Date().toISOString().split('T')[0],
      experience: data.experience,
      studentTips: data.studentTips ? [data.studentTips] : ['Stay confident and practice core DSA.'],
      rounds: data.rounds || [
        { roundNumber: 1, title: 'Online Assessment', summary: 'Coding Assessment' },
        { roundNumber: 2, title: 'Technical Interview', summary: 'Core Computer Science & DSA' }
      ]
    };

    try {
      const response = await api.post('/interview-experiences', data);
      if (response.data && response.data.data) return response.data.data;
    } catch (error) {
      console.warn('Backend interview experience submission error, storing locally:', error.message);
    }

    const currentList = getStoredExperiences();
    const updated = [newExp, ...currentList];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
    return newExp;
  }
};

export default interviewService;
