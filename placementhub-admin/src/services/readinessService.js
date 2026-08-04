import api from './api';

// Initial Mock Data for Placement Readiness Module

const INITIAL_READINESS_RULES = [
  {
    id: 'RULE-101',
    name: 'Core Software Engineering (SDE) Rule',
    dept: 'CSE / IT',
    minCgpa: 7.5,
    maxBacklogs: 0,
    minMockScore: 70,
    requiredSkills: ['Data Structures', 'Algorithms', 'Java/C++', 'System Design', 'SQL'],
    requireResumeApproval: true,
    status: 'Active'
  },
  {
    id: 'RULE-102',
    name: 'Embedded Systems & Hardware Rule',
    dept: 'ECE / EEE',
    minCgpa: 7.0,
    maxBacklogs: 0,
    minMockScore: 65,
    requiredSkills: ['Embedded C', 'VLSI / Verilog', 'Digital Electronics', 'Microcontrollers'],
    requireResumeApproval: true,
    status: 'Active'
  },
  {
    id: 'RULE-103',
    name: 'Core Mechanical & Automotive Rule',
    dept: 'MECH / CIVIL',
    minCgpa: 6.5,
    maxBacklogs: 1,
    minMockScore: 60,
    requiredSkills: ['AutoCAD', 'SolidWorks', 'Thermodynamics', 'Project Management'],
    requireResumeApproval: false,
    status: 'Active'
  }
];

const INITIAL_STUDENT_READINESS = [
  {
    id: 'SR-1',
    studentName: 'Aarav Sharma',
    usn: '1PH22CS001',
    dept: 'CSE',
    overallScore: 94,
    atsResumeScore: 92,
    mockTestScore: 95,
    skillsScore: 95,
    status: 'Placement Ready',
    resumeVerified: true,
    suggestions: ['Resume ATS match is excellent (92%).', 'Ready for Google & Amazon tier-1 campus drives.']
  },
  {
    id: 'SR-2',
    studentName: 'Ananya Verma',
    usn: '1PH22CS015',
    dept: 'CSE',
    overallScore: 88,
    atsResumeScore: 86,
    mockTestScore: 88,
    skillsScore: 90,
    status: 'Placement Ready',
    resumeVerified: true,
    suggestions: ['Include more metrics in project achievements.', 'Strong performance in mock aptitude tests.']
  },
  {
    id: 'SR-3',
    studentName: 'Rohan Mehta',
    usn: '1PH22IT042',
    dept: 'IT',
    overallScore: 91,
    atsResumeScore: 90,
    mockTestScore: 92,
    skillsScore: 92,
    status: 'Placement Ready',
    resumeVerified: true,
    suggestions: ['Complete the Microsoft System Design mock test.']
  },
  {
    id: 'SR-4',
    studentName: 'Priya Nair',
    usn: '1PH22EC018',
    dept: 'ECE',
    overallScore: 74,
    atsResumeScore: 72,
    mockTestScore: 75,
    skillsScore: 75,
    status: 'Needs Improvement',
    resumeVerified: false,
    suggestions: ['Upload updated PDF resume with ATS formatting.', 'Score above 80% on Embedded Systems mock test.']
  },
  {
    id: 'SR-5',
    studentName: 'Vikram Singh',
    usn: '1PH22EE009',
    dept: 'EEE',
    overallScore: 68,
    atsResumeScore: 65,
    mockTestScore: 70,
    skillsScore: 68,
    status: 'Action Required',
    resumeVerified: false,
    suggestions: ['Clear active backlog before Tier 1 drives.', 'Add C++ or IoT projects to resume.']
  }
];

const STORAGE_KEYS = {
  RULES: 'placementhub_admin_readiness_rules',
  STUDENTS: 'placementhub_admin_student_readiness'
};

export const getReadinessRules = async () => {
  try {
    const response = await api.get('/readiness/rules');
    if (response.data && response.data.data) {
      const rules = response.data.data.map(r => ({
        id: r.id || `RULE-${r.ruleName}`,
        name: r.ruleName || r.name,
        dept: r.department || 'CSE / IT',
        minCgpa: r.minCgpa || 7.0,
        maxBacklogs: r.maxBacklogs || 0,
        minMockScore: r.minMockScore || 65,
        requiredSkills: r.requiredSkills || [],
        requireResumeApproval: r.requireResumeApproval || true,
        status: r.isActive ? 'Active' : 'Inactive'
      }));
      if (rules.length > 0) {
        localStorage.setItem(STORAGE_KEYS.RULES, JSON.stringify(rules));
        return rules;
      }
    }
  } catch (error) {
    console.warn('Backend readiness rules API fallback:', error.message);
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RULES);
    let stored = raw ? JSON.parse(raw) : [];
    const existingIds = new Set(stored.map(r => String(r.id)));
    const missing = INITIAL_READINESS_RULES.filter(r => !existingIds.has(String(r.id)));
    if (missing.length > 0) {
      stored = [...stored, ...missing];
      localStorage.setItem(STORAGE_KEYS.RULES, JSON.stringify(stored));
    }
    return stored;
  } catch (err) {
    return INITIAL_READINESS_RULES;
  }
};

export const saveReadinessRules = (rules) => {
  localStorage.setItem(STORAGE_KEYS.RULES, JSON.stringify(rules));
};

export const addReadinessRule = async (ruleData) => {
  try {
    const response = await api.post('/readiness/rules', ruleData);
    if (response.data && response.data.data) return response.data.data;
  } catch (error) {
    console.warn('Backend add readiness rule fallback:', error.message);
  }
  const list = await getReadinessRules();
  const newRule = {
    ...ruleData,
    id: `RULE-${Date.now().toString().slice(-4)}`,
    status: ruleData.status || 'Active'
  };
  saveReadinessRules([newRule, ...list]);
  return newRule;
};

export const updateReadinessRule = async (id, updatedFields) => {
  try {
    const response = await api.put(`/readiness/rules/${id}`, updatedFields);
    if (response.data && response.data.data) return response.data.data;
  } catch (error) {
    console.warn('Backend update readiness rule fallback:', error.message);
  }
  const list = await getReadinessRules();
  const index = list.findIndex((r) => r.id === id);
  if (index === -1) return null;
  list[index] = { ...list[index], ...updatedFields };
  saveReadinessRules(list);
  return list[index];
};

export const deleteReadinessRule = async (id) => {
  try {
    await api.delete(`/readiness/rules/${id}`);
    return true;
  } catch (error) {
    console.warn('Backend delete readiness rule fallback:', error.message);
  }
  const list = await getReadinessRules();
  saveReadinessRules(list.filter((r) => r.id !== id));
  return true;
};

export const getStudentReadinessList = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STUDENTS);
    let stored = raw ? JSON.parse(raw) : [];
    const existingIds = new Set(stored.map((s) => String(s.id)));
    const missing = INITIAL_STUDENT_READINESS.filter((s) => !existingIds.has(String(s.id)));
    if (missing.length > 0) {
      stored = [...stored, ...missing];
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(stored));
    }
    return stored;
  } catch (err) {
    return INITIAL_STUDENT_READINESS;
  }
};
