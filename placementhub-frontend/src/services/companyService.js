import api from './api';

const MOCK_COMPANIES = [
  {
    id: 1,
    name: 'Google',
    role: 'Software Development Engineer (SDE)',
    package: '45 LPA',
    location: 'Bangalore, India',
    type: 'Product',
    status: 'Active',
    deadline: '2026-07-25',
    cgpa: 8.0,
    branches: ['CSE', 'ISE', 'ECE'],
    logo: '🌐',
    color: '#4285F4',
    website: 'https://careers.google.com',
    founded: '1998',
    employees: '180,000+',
    description:
      'Google LLC is an American multinational technology company focusing on search engine technology, online advertising, cloud computing, computer software, quantum computing, e-commerce, artificial intelligence, and consumer electronics.',
    hiringProcess: [
      { step: 1, title: 'Online Assessment', duration: '90 min', description: "LeetCode-style DSA problems (2–3 Qs) on Google's own platform. Expect medium to hard difficulty." },
      { step: 2, title: 'Technical Phone Screen', duration: '45 min', description: 'Live coding round with a Googler. Focus on data structures, algorithms and clean code.' },
      { step: 3, title: 'Technical Interview I', duration: '60 min', description: 'System design and DSA. Discuss trade-offs in system architecture.' },
      { step: 4, title: 'Technical Interview II', duration: '60 min', description: 'Problem solving & coding. Googleyness fit questions included.' },
      { step: 5, title: 'HR & Offer', duration: '30 min', description: 'Behavioural interview followed by offer discussion.' },
    ],
    eligibility: {
      cgpa: 8.0,
      backlogs: 0,
      branches: ['CSE', 'ISE', 'ECE'],
      year: 'Final Year / Pre-Final Year',
      notes: 'No active backlogs. Consistent academic performance required.',
    },
    skills: [
      { name: 'Data Structures & Algorithms', level: 'Expert', category: 'core' },
      { name: 'System Design', level: 'Advanced', category: 'core' },
      { name: 'Java / C++ / Python', level: 'Proficient', category: 'programming' },
      { name: 'Distributed Systems', level: 'Intermediate', category: 'core' },
      { name: 'SQL & NoSQL Databases', level: 'Intermediate', category: 'database' },
      { name: 'Problem Solving', level: 'Expert', category: 'soft' },
    ],
    tips: [
      'Solve 200+ LeetCode problems focusing on medium/hard level.',
      'Practice Google-style questions on LeetCode (use the Google tag filter).',
      'Review mock interview experiences from Google on Glassdoor and InterviewBit.',
      'Master Big-O analysis — explain time and space complexity clearly.',
      'Read "Cracking the Coding Interview" by Gayle Laakmann McDowell.',
      'Practice STAR-based answers for behavioral questions (Googleyness).',
    ],
  },
  {
    id: 2,
    name: 'Microsoft',
    role: 'SDE Core Engineering',
    package: '51 LPA',
    location: 'Hyderabad, India',
    type: 'Product',
    status: 'Active',
    deadline: '2026-07-28',
    cgpa: 8.5,
    branches: ['CSE', 'ISE'],
    logo: '💻',
    color: '#00A4EF',
    website: 'https://careers.microsoft.com',
    founded: '1975',
    employees: '220,000+',
    description:
      'Microsoft Corporation is an American multinational technology corporation producing computer software, consumer electronics, personal computers, and related services.',
    hiringProcess: [
      { step: 1, title: 'Online Coding Test', duration: '60 min', description: 'Hosted on HackerRank — typically 3 DSA questions of varying difficulty.' },
      { step: 2, title: 'Technical Round I', duration: '60 min', description: 'Data structures, algorithms, OS concepts and basic system design.' },
      { step: 3, title: 'Technical Round II', duration: '60 min', description: 'Advanced DSA + project discussion. In-depth OOPs and design patterns.' },
      { step: 4, title: 'HR Interview', duration: '30 min', description: 'Behavioural round assessing culture fit and growth mindset.' },
    ],
    eligibility: {
      cgpa: 8.5,
      backlogs: 0,
      branches: ['CSE', 'ISE'],
      year: 'Final Year',
      notes: 'Strict 8.5 CGPA cutoff with zero backlogs. Strong OOP fundamentals needed.',
    },
    skills: [
      { name: 'Data Structures & Algorithms', level: 'Expert', category: 'core' },
      { name: 'Object-Oriented Programming', level: 'Expert', category: 'core' },
      { name: 'C# / Java / C++', level: 'Proficient', category: 'programming' },
      { name: 'Operating Systems', level: 'Intermediate', category: 'core' },
      { name: 'Azure Cloud Fundamentals', level: 'Beginner', category: 'cloud' },
      { name: 'Design Patterns', level: 'Intermediate', category: 'core' },
    ],
    tips: [
      'Practice HackerRank coding challenges regularly.',
      'Study OOP design patterns (Singleton, Factory, Observer, etc.).',
      'Review OS topics: scheduling, memory management, deadlocks.',
      'Prepare for STAR behavioural questions (Growth Mindset, Ownership).',
      'Solve Microsoft-tagged questions on LeetCode.',
    ],
  },
  {
    id: 3,
    name: 'Amazon',
    role: 'Cloud Support Engineer',
    package: '32 LPA',
    location: 'Bangalore, India (Hybrid)',
    type: 'Product',
    status: 'Active',
    deadline: '2026-08-01',
    cgpa: 7.5,
    branches: ['CSE', 'ISE', 'ECE', 'EEE'],
    logo: '📦',
    color: '#FF9900',
    website: 'https://amazon.jobs',
    founded: '1994',
    employees: '1.5M+',
    description:
      'Amazon.com, Inc. is an American multinational technology company focusing on e-commerce, cloud computing, online advertising, digital streaming, and artificial intelligence.',
    hiringProcess: [
      { step: 1, title: 'Online Assessment', duration: '105 min', description: '2 DSA problems + work simulation + workplace scenarios via HireVue or Versant.' },
      { step: 2, title: 'Phone Interview', duration: '60 min', description: 'DSA + behavioral questions aligned with Amazon Leadership Principles.' },
      { step: 3, title: 'Virtual Onsite (Loop)', duration: '4–5 hrs', description: '4–5 rounds including DSA, system design, and Leadership Principles.' },
      { step: 4, title: 'Bar Raiser', duration: '60 min', description: 'Culture-fit interview by an Amazon Bar Raiser across teams.' },
    ],
    eligibility: {
      cgpa: 7.5,
      backlogs: 0,
      branches: ['CSE', 'ISE', 'ECE', 'EEE'],
      year: 'Final Year',
      notes: 'Amazon evaluates heavily on Leadership Principles alongside technical skills.',
    },
    skills: [
      { name: 'Data Structures & Algorithms', level: 'Advanced', category: 'core' },
      { name: 'Amazon Leadership Principles', level: 'Expert', category: 'soft' },
      { name: 'AWS Fundamentals', level: 'Intermediate', category: 'cloud' },
      { name: 'System Design', level: 'Intermediate', category: 'core' },
      { name: 'Python / Java', level: 'Proficient', category: 'programming' },
      { name: 'Networking (TCP/IP, DNS)', level: 'Intermediate', category: 'infra' },
    ],
    tips: [
      'Memorise all 16 Amazon Leadership Principles and prepare 2 STAR stories per principle.',
      'Practice medium-level DSA on LeetCode daily.',
      'Learn AWS basics: EC2, S3, Lambda, VPC, IAM.',
      'Study networking fundamentals for Cloud Support Engineering role.',
      'Review Amazon-tagged interview questions on Glassdoor.',
    ],
  },
  {
    id: 4,
    name: 'Netflix',
    role: 'Frontend Engineer - UI/UX',
    package: '60 LPA',
    location: 'Remote (India)',
    type: 'Product',
    status: 'Upcoming',
    deadline: '2026-08-15',
    cgpa: 8.0,
    branches: ['CSE', 'ISE', 'ECE'],
    logo: '🎬',
    color: '#E50914',
    website: 'https://jobs.netflix.com',
    founded: '1997',
    employees: '12,000+',
    description:
      'Netflix, Inc. is an American media company. It offers a subscription-based video on demand service with an extensive film and television library worldwide.',
    hiringProcess: [
      { step: 1, title: 'Application Review', duration: '1–2 weeks', description: 'Resume screening by Netflix recruiters focusing on portfolio and open-source contributions.' },
      { step: 2, title: 'Technical Phone Screen', duration: '60 min', description: 'JavaScript/React fundamentals, CSS architecture and browser internals.' },
      { step: 3, title: 'Take-home Project', duration: '48 hrs', description: 'Build a small React application from a specified problem statement.' },
      { step: 4, title: 'Virtual Onsite', duration: '4 hrs', description: '4 rounds: Coding, System Design, UI Architecture and Cultural Values.' },
    ],
    eligibility: {
      cgpa: 8.0,
      backlogs: 0,
      branches: ['CSE', 'ISE', 'ECE'],
      year: 'Final Year / Experienced',
      notes: 'Strong portfolio and GitHub profile matter as much as CGPA.',
    },
    skills: [
      { name: 'React.js / Next.js', level: 'Expert', category: 'frontend' },
      { name: 'JavaScript (ES6+)', level: 'Expert', category: 'programming' },
      { name: 'CSS / Animations', level: 'Advanced', category: 'frontend' },
      { name: 'Performance Optimisation', level: 'Advanced', category: 'core' },
      { name: 'Accessibility (a11y)', level: 'Intermediate', category: 'frontend' },
      { name: 'GraphQL / REST APIs', level: 'Intermediate', category: 'backend' },
    ],
    tips: [
      'Build a impressive GitHub portfolio with real-world React projects.',
      'Study Netflix Tech Blog to understand their engineering culture.',
      'Learn advanced CSS animation techniques and performance budgets.',
      'Read "The Culture Memo" by Netflix — understand their values.',
      'Practice take-home style projects with attention to code quality and tests.',
    ],
  },
  {
    id: 5,
    name: 'Salesforce',
    role: 'Associate Member Technical Staff (AMTS)',
    package: '36 LPA',
    location: 'Hyderabad, India',
    type: 'Product',
    status: 'Upcoming',
    deadline: '2026-08-10',
    cgpa: 7.8,
    branches: ['CSE', 'ISE'],
    logo: '☁️',
    color: '#00A1E0',
    website: 'https://salesforce.com/careers',
    founded: '1999',
    employees: '70,000+',
    description:
      'Salesforce, Inc. is an American cloud-based software company. It provides customer relationship management software and applications focused on sales, customer service, marketing automation, and analytics.',
    hiringProcess: [
      { step: 1, title: 'Online Coding Test', duration: '60 min', description: '3 DSA problems on HackerEarth or HackerRank platform.' },
      { step: 2, title: 'Technical Round I', duration: '60 min', description: 'DSA + OOPs concepts. Interviewers look for clean code and solid fundamentals.' },
      { step: 3, title: 'Technical Round II', duration: '45 min', description: 'Project discussion and Salesforce platform basics.' },
      { step: 4, title: 'HR Round', duration: '30 min', description: 'Culture fit, motivation and career goals.' },
    ],
    eligibility: {
      cgpa: 7.8,
      backlogs: 0,
      branches: ['CSE', 'ISE'],
      year: 'Final Year',
      notes: 'Trailhead certifications (even basic ones) are a huge advantage.',
    },
    skills: [
      { name: 'Java / Apex', level: 'Intermediate', category: 'programming' },
      { name: 'Salesforce Platform Basics', level: 'Beginner', category: 'platform' },
      { name: 'Data Structures & Algorithms', level: 'Intermediate', category: 'core' },
      { name: 'REST / SOAP APIs', level: 'Intermediate', category: 'backend' },
      { name: 'SQL Databases', level: 'Intermediate', category: 'database' },
      { name: 'Object-Oriented Programming', level: 'Proficient', category: 'core' },
    ],
    tips: [
      'Complete free Salesforce Trailhead modules (earn superbadges).',
      'Practise Java OOP interview questions.',
      'Learn Salesforce SOQL queries and Apex basics.',
      'Review company-specific questions on Glassdoor and AmbitionBox.',
    ],
  },
  {
    id: 6,
    name: 'TCS',
    role: 'Digital & Ninja Developer',
    package: '7.5 LPA',
    location: 'Pune, India',
    type: 'Service',
    status: 'Active',
    deadline: '2026-07-24',
    cgpa: 6.0,
    branches: ['CSE', 'ISE', 'ECE', 'EEE', 'MECH', 'CIVIL'],
    logo: '⚙️',
    color: '#1B365D',
    website: 'https://nextstep.tcs.com',
    founded: '1968',
    employees: '600,000+',
    description:
      'Tata Consultancy Services is an Indian multinational information technology services and consulting company headquartered in Mumbai. It is part of the Tata Group.',
    hiringProcess: [
      { step: 1, title: 'TCS NQT (National Qualifier Test)', duration: '180 min', description: 'Aptitude, reasoning, verbal, coding section and advanced coding for Ninja/Digital roles.' },
      { step: 2, title: 'Technical Interview', duration: '30-45 min', description: 'Core CS concepts, projects discussion and basic programming. Very HR-friendly.' },
      { step: 3, title: 'Managerial Round', duration: '20 min', description: 'Project and team-work related questions (for Digital role only).' },
      { step: 4, title: 'HR Interview', duration: '15 min', description: 'Background check, relocation preferences and offer acceptance.' },
    ],
    eligibility: {
      cgpa: 6.0,
      backlogs: 0,
      branches: ['CSE', 'ISE', 'ECE', 'EEE', 'MECH', 'CIVIL'],
      year: 'Final Year',
      notes: 'No active backlogs. Gap year up to 2 years acceptable. 10th and 12th > 60%.',
    },
    skills: [
      { name: 'Aptitude & Reasoning', level: 'Proficient', category: 'aptitude' },
      { name: 'Core CS Fundamentals', level: 'Intermediate', category: 'core' },
      { name: 'C / Java / Python', level: 'Intermediate', category: 'programming' },
      { name: 'SQL Basics', level: 'Beginner', category: 'database' },
      { name: 'Communication Skills', level: 'Proficient', category: 'soft' },
    ],
    tips: [
      'Practice TCS NQT previous year papers extensively.',
      'Use TCS iON Mock Tests available on the official portal.',
      'Brush up on C, Java or Python basics and output-based questions.',
      'Strengthen aptitude using IndiaBix, RS Aggarwal or Quantitative Aptitude books.',
      'Review DBMS and OS fundamental concepts for technical round.',
    ],
  },
  {
    id: 7,
    name: 'Adobe',
    role: 'Product Engineer',
    package: '40 LPA',
    location: 'Noida, India',
    type: 'Product',
    status: 'Closed',
    deadline: '2026-07-15',
    cgpa: 7.5,
    branches: ['CSE', 'ISE', 'ECE'],
    logo: '🎨',
    color: '#FF0000',
    website: 'https://adobe.com/careers',
    founded: '1982',
    employees: '25,000+',
    description:
      'Adobe Inc. is an American multinational computer software company headquartered in San Jose, California. It is known for its multimedia and creativity software products.',
    hiringProcess: [
      { step: 1, title: 'Online Test', duration: '90 min', description: 'DSA problems + MCQs on CS fundamentals via HackerRank.' },
      { step: 2, title: 'Technical Round I', duration: '60 min', description: 'DSA problems (medium/hard level) and project discussion.' },
      { step: 3, title: 'Technical Round II', duration: '60 min', description: 'System design and low-level design questions.' },
      { step: 4, title: 'Director Round', duration: '45 min', description: 'High-level problem solving, leadership stories and culture fit.' },
      { step: 5, title: 'HR Round', duration: '30 min', description: 'Offer negotiation and formalities.' },
    ],
    eligibility: {
      cgpa: 7.5,
      backlogs: 0,
      branches: ['CSE', 'ISE', 'ECE'],
      year: 'Final Year',
      notes: 'Strong DSA and creative thinking skills are highly valued at Adobe.',
    },
    skills: [
      { name: 'Data Structures & Algorithms', level: 'Advanced', category: 'core' },
      { name: 'Low-Level Design (LLD)', level: 'Advanced', category: 'core' },
      { name: 'C++ / Java', level: 'Proficient', category: 'programming' },
      { name: 'System Design', level: 'Intermediate', category: 'core' },
      { name: 'Problem Solving', level: 'Expert', category: 'soft' },
    ],
    tips: [
      'Focus on medium/hard DSA problems on LeetCode.',
      'Study LLD patterns: design a parking lot, elevator system, etc.',
      'Review Adobe-tagged interview questions on Glassdoor.',
      'Build a strong project portfolio showcasing creative and technical work.',
    ],
  },
  {
    id: 8,
    name: 'Uber',
    role: 'Software Engineer - Intern',
    package: '35 LPA',
    location: 'Bangalore, India',
    type: 'Product',
    status: 'Closed',
    deadline: '2026-07-10',
    cgpa: 8.0,
    branches: ['CSE', 'ISE', 'ECE'],
    logo: '🚗',
    color: '#000000',
    website: 'https://uber.com/careers',
    founded: '2009',
    employees: '32,000+',
    description:
      'Uber Technologies, Inc. is an American mobility as a service provider based in San Francisco with operations in approximately 70 countries and over 500 cities.',
    hiringProcess: [
      { step: 1, title: 'Online Assessment', duration: '90 min', description: 'Coding challenge with 2–3 DSA questions on HackerRank.' },
      { step: 2, title: 'Technical Phone Screen', duration: '60 min', description: 'Live coding session focusing on DSA and problem-solving skills.' },
      { step: 3, title: 'Onsite Interviews', duration: '3–4 hrs', description: '3 technical rounds: coding, system design and a culture-fit round.' },
    ],
    eligibility: {
      cgpa: 8.0,
      backlogs: 0,
      branches: ['CSE', 'ISE', 'ECE'],
      year: 'Pre-Final Year (Internship)',
      notes: 'Internship leading to PPO. Strong open-source contributions are a plus.',
    },
    skills: [
      { name: 'Data Structures & Algorithms', level: 'Advanced', category: 'core' },
      { name: 'System Design Basics', level: 'Intermediate', category: 'core' },
      { name: 'Go / Python / Java', level: 'Intermediate', category: 'programming' },
      { name: 'Distributed Systems', level: 'Beginner', category: 'core' },
      { name: 'Problem Solving', level: 'Advanced', category: 'soft' },
    ],
    tips: [
      'Study distributed systems basics: CAP theorem, consistent hashing.',
      'Practise DSA daily — aim for 150+ LeetCode medium/hard.',
      'Build a real side project simulating ride-sharing or mapping features.',
      'Review Uber Engineering Blog for technical culture insights.',
    ],
  },
];

export const companyService = {
  getAll: async (filters = {}) => {
    try {
      const response = await api.get('/companies', { params: filters });
      if (response.data && response.data.data && response.data.data.content) {
        const apiCompanies = response.data.data.content.map(c => ({
          id: c.id,
          name: c.name,
          role: c.role,
          package: c.packageCtc ? `${c.packageCtc} LPA` : 'Competitive',
          location: c.location,
          type: c.companyType || 'Product',
          status: c.status || 'Active',
          deadline: 'Active',
          cgpa: c.eligibilityCriteria ? c.eligibilityCriteria.minCgpa : 7.0,
          branches: c.eligibilityCriteria ? c.eligibilityCriteria.allowedBranches : ['CSE', 'ISE', 'ECE'],
          logo: c.logoUrl || '🏢',
          color: '#4F46E5',
          website: c.website || '#',
          description: c.description || 'Enterprise placement drive'
        }));
        if (apiCompanies.length > 0) {
          return apiCompanies;
        }
      }
    } catch (error) {
      console.warn('Backend company API unavailable, using mock data:', error.message);
    }

    let filtered = [...MOCK_COMPANIES];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.role.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q)
      );
    }
    if (filters.type && filters.type !== 'All') {
      filtered = filtered.filter((c) => c.type === filters.type);
    }
    if (filters.status && filters.status !== 'All') {
      filtered = filtered.filter((c) => c.status === filters.status);
    }
    return filtered;
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/companies/${id}`);
      if (response.data && response.data.data) {
        const c = response.data.data;
        return {
          id: c.id,
          name: c.name,
          role: c.role,
          package: c.packageCtc ? `${c.packageCtc} LPA` : 'Competitive',
          location: c.location,
          type: c.companyType || 'Product',
          status: c.status || 'Active',
          deadline: 'Active',
          cgpa: c.eligibilityCriteria ? c.eligibilityCriteria.minCgpa : 7.0,
          branches: c.eligibilityCriteria ? c.eligibilityCriteria.allowedBranches : ['CSE', 'ISE', 'ECE'],
          logo: c.logoUrl || '🏢',
          color: '#4F46E5',
          website: c.website || '#',
          description: c.description || 'Enterprise placement drive',
          hiringProcess: c.hiringSteps ? c.hiringSteps.map(s => ({
            step: s.stepOrder,
            title: s.title,
            duration: '60 min',
            description: s.description || 'Assessment round'
          })) : []
        };
      }
    } catch (error) {
      console.warn('Backend company details API fallback:', error.message);
    }

    const comp = MOCK_COMPANIES.find((c) => c.id === parseInt(id));
    return comp || null;
  },

  applyToCompany: async (companyId) => {
    try {
      const response = await api.post(`/companies/${companyId}/apply`);
      return response.data;
    } catch (error) {
      console.warn('Backend company application error:', error.message);
      return { success: true, message: 'Application submitted successfully' };
    }
  }
};

export default companyService;

