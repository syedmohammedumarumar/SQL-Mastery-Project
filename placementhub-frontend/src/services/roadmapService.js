// Enhanced roadmapService with datasets and local storage engines for Resources, Progress Tracking, and Mock Tests
import api from './api';

const PROGRESS_STORAGE_KEY = 'placementhub_roadmap_progress';
const TEST_RESULTS_STORAGE_KEY = 'placementhub_test_results';

const getProgressFromStorage = () => {
  try {
    const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch (err) {
    console.error('Failed to load roadmap progress:', err);
    return {};
  }
};

const saveProgressToStorage = (progress) => {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Failed to save roadmap progress:', err);
  }
};

const getTestResultsFromStorage = () => {
  try {
    const saved = localStorage.getItem(TEST_RESULTS_STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch (err) {
    console.error('Failed to load test results:', err);
    return {};
  }
};

const saveTestResultsToStorage = (results) => {
  try {
    localStorage.setItem(TEST_RESULTS_STORAGE_KEY, JSON.stringify(results));
  } catch (err) {
    console.error('Failed to save test result:', err);
  }
};

// Beginner Placement Preparation Roadmap Data
const beginnerRoadmapData = [
  {
    id: 'b-m1',
    milestone: 'Milestone 1: Programming Fundamentals & Language Mastery',
    estimatedWeeks: 'Weeks 1 - 3',
    description: 'Master a primary programming language (C++, Java, or Python) along with essential syntax, I/O, and OOP principles.',
    category: 'Fundamentals',
    steps: [
      {
        id: 'b-1-1',
        title: 'Variables, Data Types, and Operators',
        description: 'Understand primitive data types, type casting, arithmetic/logical operators, and basic input/output.',
        resources: [
          { name: 'GeeksforGeeks Basics', url: 'https://www.geeksforgeeks.org/c-plus-plus/' },
          { name: 'LeetCode Easy Practice', url: 'https://leetcode.com/problemset/all/?difficulty=EASY' }
        ]
      },
      {
        id: 'b-1-2',
        title: 'Control Statements & Loops',
        description: 'Master if-else conditions, switch cases, for, while, and do-while loops with pattern printing practice.',
        resources: [
          { name: 'W3Schools Syntax Guide', url: 'https://www.w3schools.com/cpp/' }
        ]
      },
      {
        id: 'b-1-3',
        title: 'Functions, Memory & Pointers / References',
        description: 'Understand pass-by-value vs pass-by-reference, scope of variables, stack memory, and basic pointers.',
        resources: [
          { name: 'Pointers Demystified', url: 'https://www.geeksforgeeks.org/pointers-in-c-and-c-plus-plus/' }
        ]
      },
      {
        id: 'b-1-4',
        title: 'Object-Oriented Programming (OOP)',
        description: 'Learn Classes, Objects, Inheritance, Polymorphism, Encapsulation, and Abstraction with real-world examples.',
        resources: [
          { name: 'OOPs Concepts in 4 Steps', url: 'https://www.geeksforgeeks.org/object-oriented-programming-in-cpp/' }
        ]
      }
    ]
  },
  {
    id: 'b-m2',
    milestone: 'Milestone 2: Data Structures & Algorithms (DSA)',
    estimatedWeeks: 'Weeks 4 - 10',
    description: 'Build strong problem-solving proficiency across fundamental to advanced algorithms for coding rounds.',
    category: 'DSA',
    steps: [
      {
        id: 'b-2-1',
        title: 'Arrays, Strings & Time/Space Complexity',
        description: 'Big-O notation, sliding window, two-pointers, prefix sum, string manipulation.',
        resources: [
          { name: 'Striver DSA Sheet', url: 'https://takeuforward.org/strivers-a2zdsa-course/strivers-a2z-dsa-course-sheet-2/' }
        ]
      },
      {
        id: 'b-2-2',
        title: 'Recursion & Backtracking',
        description: 'Base conditions, call stack, subsets generation, N-Queens, Sudoku solver.',
        resources: [
          { name: 'Recursion Playlist - YouTube', url: 'https://www.youtube.com/results?search_query=recursion+striver' }
        ]
      },
      {
        id: 'b-2-3',
        title: 'Linked List, Stacks & Queues',
        description: 'Singly & doubly linked lists, monotonic stack, LRU Cache implementation.',
        resources: [
          { name: 'LeetCode Stack Problems', url: 'https://leetcode.com/tag/stack/' }
        ]
      },
      {
        id: 'b-2-4',
        title: 'Trees & Binary Search Trees (BST)',
        description: 'Tree traversals (Inorder, Preorder, Postorder, BFS/DFS), LCA, Tree Diameter, BST Insert/Delete.',
        resources: [
          { name: 'Tree Traversals Explained', url: 'https://leetcode.com/tag/tree/' }
        ]
      },
      {
        id: 'b-2-5',
        title: 'Graphs & Dynamic Programming (DP)',
        description: 'BFS/DFS, Dijkstra, Topological Sort, 1D DP, Knapsack, Longest Common Subsequence.',
        resources: [
          { name: 'NeetCode 150 DP Track', url: 'https://neetcode.io/roadmap' }
        ]
      }
    ]
  },
  {
    id: 'b-m3',
    milestone: 'Milestone 3: Core Computer Science Fundamentals',
    estimatedWeeks: 'Weeks 11 - 13',
    description: 'Ace technical interview theory questions on Database Systems, Operating Systems, and Computer Networks.',
    category: 'Core CS',
    steps: [
      {
        id: 'b-3-1',
        title: 'Database Management Systems (DBMS) & SQL',
        description: 'ACID properties, Normalization (1NF to 3NF), Indexing, SQL Joins, Group By, Subqueries.',
        resources: [
          { name: 'SQL Zoo Exercises', url: 'https://sqlzoo.net/' },
          { name: 'DBMS Top 50 Questions', url: 'https://www.geeksforgeeks.org/dbms-interview-questions/' }
        ]
      },
      {
        id: 'b-3-2',
        title: 'Operating Systems (OS)',
        description: 'Process vs Thread, CPU Scheduling (FCFS, Round Robin), Deadlocks, Paging, Virtual Memory.',
        resources: [
          { name: 'OS Interview Preparation Guide', url: 'https://www.geeksforgeeks.org/operating-systems/' }
        ]
      },
      {
        id: 'b-3-3',
        title: 'Computer Networks (CN)',
        description: 'OSI 7-Layer Model, TCP/IP, HTTP/HTTPS, DNS, Handshake, IP Addressing & Subnetting.',
        resources: [
          { name: 'CN GateSmashers Playlist', url: 'https://www.youtube.com/results?search_query=gate+smashers+cn' }
        ]
      }
    ]
  },
  {
    id: 'b-m4',
    milestone: 'Milestone 4: Web Development & Portfolio Projects',
    estimatedWeeks: 'Weeks 14 - 17',
    description: 'Build 2 full-stack or frontend projects to showcase in your resume during technical rounds.',
    category: 'Projects',
    steps: [
      {
        id: 'b-4-1',
        title: 'Frontend Mastery (HTML, CSS, JavaScript, React)',
        description: 'DOM Manipulation, ES6+ Features, Async/Await, React Hooks, State Management, API Fetching.',
        resources: [
          { name: 'FreeCodeCamp Web Dev', url: 'https://www.freecodecamp.org/' }
        ]
      },
      {
        id: 'b-4-2',
        title: 'Backend API Development & Database Integration',
        description: 'Node.js / Express or Django / Spring Boot, RESTful APIs, JWT Auth, MongoDB / PostgreSQL.',
        resources: [
          { name: 'Express Docs', url: 'https://expressjs.com/' }
        ]
      },
      {
        id: 'b-4-3',
        title: 'Resume Building & Git / GitHub Deployment',
        description: 'Create ATS-friendly single-page resume, host projects on Vercel/Netlify, push clean code to GitHub.',
        resources: [
          { name: 'Overleaf Resume Templates', url: 'https://www.overleaf.com/gallery/tagged/cv' }
        ]
      }
    ]
  },
  {
    id: 'b-m5',
    milestone: 'Milestone 5: Aptitude, System Design & HR Preparation',
    estimatedWeeks: 'Weeks 18 - 20',
    description: 'Final lap preparation for online screening tests, system architecture basics, and HR interview questions.',
    category: 'Aptitude & HR',
    steps: [
      {
        id: 'b-5-1',
        title: 'Quantitative & Logical Aptitude',
        description: 'Percentage, Profit & Loss, Time & Work, Speed & Distance, Blood Relations, Syllogisms.',
        resources: [
          { name: 'IndiaBIX Aptitude Practice', url: 'https://www.indiabix.com/' }
        ]
      },
      {
        id: 'b-5-2',
        title: 'High Level System Design Basics (HLD/LLD)',
        description: 'Client-Server Architecture, Load Balancers, Caching (Redis), Database Sharding, Scalability.',
        resources: [
          { name: 'System Design Primer (GitHub)', url: 'https://github.com/donnemartin/system-design-primer' }
        ]
      },
      {
        id: 'b-5-3',
        title: 'Behavioral & HR Round Preparation',
        description: 'STAR Method (Situation, Task, Action, Result) for "Tell me about a challenge", "Why this company?".',
        resources: [
          { name: 'HR Round Questions Guide', url: 'https://www.geeksforgeeks.org/hr-interview-questions/' }
        ]
      }
    ]
  }
];

// Company Specific Roadmaps Data
const companyRoadmapsData = [
  {
    id: 'comp-google',
    name: 'Google',
    badge: 'Tier 1 Product',
    logo: '🔴🟡🟢🔵',
    difficulty: 'Hard',
    avgPackage: '30 - 45 LPA',
    roundsCount: 5,
    overview: 'Focuses heavily on algorithm optimization, clean code, edge case handling, graph theory, and dynamic programming.',
    rounds: [
      { name: 'Online Assessment (OA)', duration: '90 mins', description: '2 complex algorithmic questions focusing on Graphs or Advanced DP.' },
      { name: 'Technical Round 1', duration: '45 mins', description: 'Deep dive into Data Structures, Trees, Graphs, and algorithm analysis.' },
      { name: 'Technical Round 2', duration: '45 mins', description: 'System efficiency, memory optimization, and medium-hard DP problems.' },
      { name: 'Googleyness & Leadership', duration: '45 mins', description: 'Behavioral scenarios, teamwork, and ethics alignment.' }
    ],
    mustDoTopics: ['Graphs & Shortest Path', 'Dynamic Programming', 'Trie & Segment Trees', 'Sliding Window', 'Concurrency'],
    popularProblems: [
      { title: 'Word Ladder I & II', diff: 'Hard', link: 'https://leetcode.com/problems/word-ladder/' },
      { title: 'Course Schedule II', diff: 'Medium', link: 'https://leetcode.com/problems/course-schedule-ii/' },
      { title: 'Median of Two Sorted Arrays', diff: 'Hard', link: 'https://leetcode.com/problems/median-of-two-sorted-arrays/' }
    ]
  },
  {
    id: 'comp-microsoft',
    name: 'Microsoft',
    badge: 'Product Giant',
    logo: '🟦🟩🟨🟥',
    difficulty: 'Medium - Hard',
    avgPackage: '25 - 40 LPA',
    roundsCount: 4,
    overview: 'Emphasis on Trees, Linked Lists, Strings, Object-Oriented Design, and System Design fundamentals.',
    rounds: [
      { name: 'Codility OA', duration: '60 mins', description: '3 coding questions with time limit constraint.' },
      { name: 'Technical Round 1', duration: '45 mins', description: 'Binary Tree traversals, BST validation, string parsing.' },
      { name: 'Technical Round 2 (System Design)', duration: '45 mins', description: 'Design a scalable service (e.g. URL Shortener, Notification System).' },
      { name: 'AA (As-If) Managerial Round', duration: '45 mins', description: 'Culture fit, resume projects, and design decisions.' }
    ],
    mustDoTopics: ['Binary Trees & BST', 'Linked List & LRU Cache', 'Low Level Design (LLD)', 'Strings & Trie', 'DBMS & Indexing'],
    popularProblems: [
      { title: 'Serialize and Deserialize Binary Tree', diff: 'Hard', link: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/' },
      { title: 'LRU Cache', diff: 'Medium', link: 'https://leetcode.com/problems/lru-cache/' },
      { title: 'Reverse Nodes in k-Group', diff: 'Hard', link: 'https://leetcode.com/problems/reverse-nodes-in-k-group/' }
    ]
  },
  {
    id: 'comp-amazon',
    name: 'Amazon',
    badge: 'E-Commerce Leader',
    logo: '🟧⬛',
    difficulty: 'Medium - Hard',
    avgPackage: '28 - 35 LPA',
    roundsCount: 4,
    overview: 'Strict emphasis on Amazon Leadership Principles (LP) alongside Data Structures (Heaps, Trees, Graphs, Matrix).',
    rounds: [
      { name: 'Online Assessment (OA)', duration: '120 mins', description: '2 Coding questions + Work Simulation & Behavioral Survey.' },
      { name: 'Technical Round 1', duration: '45 mins', description: 'Data structures + 2 Leadership Principles questions.' },
      { name: 'Technical Round 2', duration: '45 mins', description: 'Advanced problem solving + 2 Leadership Principles questions.' },
      { name: 'Bar Raiser Round', duration: '60 mins', description: 'Behavioral deep dive, scalability, and algorithm tradeoffs.' }
    ],
    mustDoTopics: ['Priority Queue / Heap', 'BFS / DFS Graph Traversal', '14 Leadership Principles', 'Matrix DP', 'Sliding Window'],
    popularProblems: [
      { title: 'Reorganize String', diff: 'Medium', link: 'https://leetcode.com/problems/reorganize-string/' },
      { title: 'Top K Frequent Elements', diff: 'Medium', link: 'https://leetcode.com/problems/top-k-frequent-elements/' },
      { title: 'Rotting Oranges', diff: 'Medium', link: 'https://leetcode.com/problems/rotting-oranges/' }
    ]
  },
  {
    id: 'comp-tcs',
    name: 'TCS (Digital / Prime)',
    badge: 'Mass Recruiter / Digital',
    logo: '🔷🔴',
    difficulty: 'Easy - Medium',
    avgPackage: '3.6 - 9 LPA',
    roundsCount: 3,
    overview: 'Focuses heavily on Quantitative Aptitude, Logical Reasoning, Basic Coding (Arrays/Strings), and Core CS subjects.',
    rounds: [
      { name: 'NQT National Qualifier Test', duration: '180 mins', description: 'Aptitude, Verbal, Logical + 2 Basic-Medium Coding Questions.' },
      { name: 'Technical Interview', duration: '30 mins', description: 'Project deep dive, SQL queries, OOPs, and basic C++/Java code.' },
      { name: 'Managerial & HR Round', duration: '20 mins', description: 'Willingness to relocate, bond agreements, and communication.' }
    ],
    mustDoTopics: ['Quantitative Aptitude', 'String Manipulation', 'Basic Array Searching/Sorting', 'SQL Queries & Joins', 'OOPs Concepts'],
    popularProblems: [
      { title: 'Fibonacci & Prime Series Problems', diff: 'Easy', link: 'https://www.geeksforgeeks.org/c-programs-gq/' },
      { title: 'Matrix Rotation & Transpose', diff: 'Easy', link: 'https://leetcode.com/problems/rotate-image/' },
      { title: 'SQL Joins & Group By Queries', diff: 'Easy', link: 'https://leetcode.com/problemset/database/' }
    ]
  },
  {
    id: 'comp-atlassian',
    name: 'Atlassian',
    badge: 'SaaS Leader',
    logo: '🟦⬜',
    difficulty: 'Hard',
    avgPackage: '40 - 55 LPA',
    roundsCount: 5,
    overview: 'High priority on Code Craftsmanship, System Design (LLD/HLD), Data Structures, and Values interview.',
    rounds: [
      { name: 'Online Assessment', duration: '90 mins', description: '3 Data structure & algorithm questions on HackerRank.' },
      { name: 'Coding & Data Structures', duration: '60 mins', description: 'Interactive coding with emphasis on edge cases and test cases.' },
      { name: 'Object Oriented / LLD', duration: '60 mins', description: 'Design a library, rate limiter, or file storage system.' },
      { name: 'System Design HLD', duration: '60 mins', description: 'Architecting distributed systems and caching mechanisms.' },
      { name: 'Values & Leadership Round', duration: '45 mins', description: 'Atlassian values (Open company no BS, Play as a team).' }
    ],
    mustDoTopics: ['Rate Limiter LLD', 'LRU / LFU Cache', 'Concurrent Data Structures', 'Graph Algorithms', 'System Architecture'],
    popularProblems: [
      { title: 'Design In-Memory File System', diff: 'Hard', link: 'https://leetcode.com/problems/design-in-memory-file-system/' },
      { title: 'Design Hit Counter', diff: 'Medium', link: 'https://leetcode.com/problems/design-hit-counter/' },
      { title: 'Snake and Ladders Game', diff: 'Medium', link: 'https://leetcode.com/problems/snakes-and-ladders/' }
    ]
  }
];

// Phase 5B — Resources Dataset (Notes, PDFs, Videos, Practice Questions)
const resourcesData = [
  {
    id: 'res-1',
    title: 'Complete Data Structures & Algorithms Revision Notes',
    type: 'Notes',
    category: 'DSA',
    fileSize: '4.2 MB',
    format: 'Markdown / PDF',
    author: 'PlacementHub Editorial',
    rating: 4.9,
    description: 'Comprehensive quick-revision cheat sheet covering Arrays, Strings, Trees, Graphs, DP, and Bit Manipulation with code snippets in C++ and Java.',
    link: 'https://github.com/jwasham/coding-interview-university'
  },
  {
    id: 'res-2',
    title: 'Top 100 SQL Queries & Database Interview Questions PDF',
    type: 'PDFs',
    category: 'Core CS',
    fileSize: '2.8 MB',
    format: 'PDF Document',
    author: 'Database Expert Team',
    rating: 4.8,
    description: 'Handpicked SQL interview queries including subqueries, self-joins, window functions, and indexing optimization scenarios.',
    link: 'https://sqlzoo.net/'
  },
  {
    id: 'res-3',
    title: 'System Design Fundamentals & Architecture Masterclass',
    type: 'Videos',
    category: 'System Design',
    duration: '2h 15m',
    format: 'Video Lecture',
    author: 'Senior Systems Architect',
    rating: 4.95,
    description: 'Video walkthrough of scalability principles, load balancers, CDN caching, database sharding, and microservices design.',
    link: 'https://www.youtube.com/watch?v=xpDnVSmNFX0'
  },
  {
    id: 'res-4',
    title: 'Quantitative Aptitude & Logical Reasoning Practice Set',
    type: 'Practice Questions',
    category: 'Aptitude',
    questionCount: 150,
    format: 'Interactive Quiz Set',
    author: 'Aptitude Cell',
    rating: 4.75,
    description: '150 solved questions with step-by-step explanations covering Time & Work, Percentages, Permutations, and Syllogisms.',
    link: 'https://www.indiabix.com/'
  },
  {
    id: 'res-5',
    title: 'Operating Systems & Concurrency Deep Dive PDF',
    type: 'PDFs',
    category: 'Core CS',
    fileSize: '3.5 MB',
    format: 'PDF Book',
    author: 'Prof. CS Educator',
    rating: 4.85,
    description: 'Deep dive into Process Synchronization, Mutex/Semaphores, Memory Paging, Deadlock Avoidance, and Virtual Memory.',
    link: 'https://www.geeksforgeeks.org/operating-systems/'
  },
  {
    id: 'res-6',
    title: 'Dynamic Programming Patterns Video Series',
    type: 'Videos',
    category: 'DSA',
    duration: '4h 30m',
    format: 'Video Series',
    author: 'Striver (takeUforward)',
    rating: 4.98,
    description: 'Master 1D, 2D, Grid DP, Knapsack, and Subsequence problems from scratch to advanced optimizations.',
    link: 'https://www.youtube.com/results?search_query=striver+dp+series'
  }
];

// Phase 5D — Mock Tests Dataset
const mockTestsData = [
  {
    id: 'test-1',
    title: 'Full Placement Aptitude & Technical Screening Test',
    category: 'Full Mock',
    durationMinutes: 45,
    totalQuestions: 15,
    totalMarks: 60,
    passScore: 40,
    difficulty: 'Medium',
    description: 'Simulates national qualifier tests featuring Quantitative Aptitude, Logical Reasoning, Core CS, and basic DSA.',
    questions: [
      {
        id: 'q1',
        question: 'A train 240 m long passes a pole in 24 seconds. How long will it take to pass a platform 650 m long?',
        options: ['65 seconds', '89 seconds', '100 seconds', '150 seconds'],
        correctIndex: 1,
        explanation: 'Speed = 240/24 = 10 m/s. Total distance to cross platform = 240 + 650 = 890 m. Time = 890/10 = 89 seconds.'
      },
      {
        id: 'q2',
        question: 'Which of the following data structures is best suited for implementing an LRU Cache?',
        options: ['Array + Stack', 'Doubly Linked List + Hash Map', 'Binary Search Tree + Queue', 'Singly Linked List'],
        correctIndex: 1,
        explanation: 'A Hash Map provides O(1) key lookups, while a Doubly Linked List allows O(1) removal and addition of nodes.'
      },
      {
        id: 'q3',
        question: 'In SQL, which command is used to remove all records from a table without logging individual row deletions?',
        options: ['DELETE', 'DROP', 'TRUNCATE', 'REMOVE'],
        correctIndex: 2,
        explanation: 'TRUNCATE removes all rows faster than DELETE because it deallocates data pages instead of logging row deletions.'
      },
      {
        id: 'q4',
        question: 'What is the worst-case time complexity of QuickSort?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'],
        correctIndex: 2,
        explanation: 'Worst case happens when the pivot chosen is always the smallest or largest element (e.g. already sorted array), yielding O(n²).'
      },
      {
        id: 'q5',
        question: 'In Operating Systems, which condition is NOT required for a Deadlock to occur?',
        options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption', 'Circular Wait'],
        correctIndex: 2,
        explanation: 'No Preemption is required for deadlock. If preemption is allowed, deadlock cannot occur.'
      }
    ]
  },
  {
    id: 'test-2',
    title: 'TCS NQT Digital & Aptitude Practice Test',
    category: 'Company Mock',
    durationMinutes: 30,
    totalQuestions: 10,
    totalMarks: 40,
    passScore: 25,
    difficulty: 'Easy - Medium',
    description: 'Targeted preparation test aligned with TCS NQT pattern (Quantitative, Verbal, & Programming Concepts).',
    questions: [
      {
        id: 't2-q1',
        question: 'If 12 men can complete a work in 20 days, how many men are needed to complete the same work in 15 days?',
        options: ['16 men', '18 men', '20 men', '24 men'],
        correctIndex: 0,
        explanation: 'Total Man-Days = 12 * 20 = 240. Men needed = 240 / 15 = 16 men.'
      },
      {
        id: 't2-q2',
        question: 'What will be the output of printing: printf("%d", sizeof(char*)) on a 64-bit architecture system?',
        options: ['1', '2', '4', '8'],
        correctIndex: 3,
        explanation: 'On a 64-bit operating system, all memory pointers occupy 8 bytes of storage.'
      }
    ]
  },
  {
    id: 'test-3',
    title: 'Google & Product Companies DSA Challenge',
    category: 'Coding Mock',
    durationMinutes: 60,
    totalQuestions: 10,
    totalMarks: 50,
    passScore: 35,
    difficulty: 'Hard',
    description: 'High difficulty algorithmic questions on Trees, Graphs, Dynamic Programming, and System Optimization.',
    questions: [
      {
        id: 't3-q1',
        question: 'What is the time complexity to find the Shortest Path in a weighted graph using Dijkstra Algorithm with a Min-Heap?',
        options: ['O(V + E)', 'O(E log V)', 'O(V²)', 'O(V * E)'],
        correctIndex: 1,
        explanation: 'With a Min-Heap implementation, extracting minimum key takes O(log V) leading to O((V + E) log V) = O(E log V).'
      }
    ]
  }
];

export const roadmapService = {
  getBeginnerRoadmap: async () => {
    return beginnerRoadmapData;
  },

  getCompanyRoadmaps: async () => {
    return companyRoadmapsData;
  },

  getResources: async () => {
    return resourcesData;
  },

  getMockTests: async () => {
    return mockTestsData;
  },

  getCompletedSteps: () => {
    return getProgressFromStorage();
  },

  toggleStepCompletion: (stepId) => {
    const progress = getProgressFromStorage();
    const updated = { ...progress, [stepId]: !progress[stepId] };
    saveProgressToStorage(updated);
    return updated;
  },

  getOverallProgress: () => {
    const progress = getProgressFromStorage();
    const allStepIds = beginnerRoadmapData.flatMap(m => m.steps.map(s => s.id));
    const completedCount = allStepIds.filter(id => progress[id]).length;
    const total = allStepIds.length;

    // Calculate progress by category
    const categoryStats = {};
    beginnerRoadmapData.forEach(m => {
      const cat = m.category;
      if (!categoryStats[cat]) {
        categoryStats[cat] = { total: 0, completed: 0 };
      }
      m.steps.forEach(s => {
        categoryStats[cat].total += 1;
        if (progress[s.id]) {
          categoryStats[cat].completed += 1;
        }
      });
    });

    return {
      completedCount,
      total,
      percentage: total > 0 ? Math.round((completedCount / total) * 100) : 0,
      categoryStats
    };
  },

  // Test Results LocalStorage Handling
  getTestResults: () => {
    return getTestResultsFromStorage();
  },

  saveTestResult: (testId, resultData) => {
    const results = getTestResultsFromStorage();
    const updated = {
      ...results,
      [testId]: {
        ...resultData,
        submittedAt: new Date().toISOString()
      }
    };
    saveTestResultsToStorage(updated);
    return updated;
  },

  // REST API Integrations
  fetchRoadmapsFromApi: async (category) => {
    try {
      const response = await api.get('/roadmaps', { params: { category } });
      return response.data;
    } catch (error) {
      console.warn('Backend roadmap API fallback:', error.message);
      return null;
    }
  },

  toggleTopicApi: async (topicId) => {
    try {
      const response = await api.post(`/topics/${topicId}/complete`);
      return response.data;
    } catch (error) {
      console.warn('Backend topic completion API fallback:', error.message);
      return null;
    }
  },

  submitMockTestApi: async (testId, answers) => {
    try {
      const response = await api.post(`/mocktests/${testId}/submit`, { answers });
      return response.data;
    } catch (error) {
      console.warn('Backend mock test submission API fallback:', error.message);
      return null;
    }
  }
};

export default roadmapService;

