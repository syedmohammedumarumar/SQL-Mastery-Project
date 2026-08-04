import api from './api';

// Initial mock data for company management module
const INITIAL_COMPANIES = [
  {
    id: 'COMP-1001',
    name: 'Google Inc.',
    code: 'GOOG',
    industry: 'Product & Tech',
    website: 'https://careers.google.com',
    role: 'Software Development Engineer (SDE-1)',
    ctc: 32.0,
    ctcDisplay: '₹32.0 LPA',
    baseSalary: '₹22.0 LPA',
    location: 'Bengaluru / Hyderabad',
    eligibilityCgpa: 8.0,
    maxBacklogs: 0,
    eligibleDepts: ['CSE', 'IT', 'ECE'],
    status: 'Active Drive',
    driveDate: '2026-08-14',
    deadline: '2026-08-10',
    requiredSkills: ['Data Structures', 'Algorithms', 'System Design', 'Java/C++', 'Problem Solving'],
    hiringRounds: [
      'Online Coding Assessment (2 Problems)',
      'Technical Interview 1 (DSA & Problem Solving)',
      'Technical Interview 2 (System Design & CS Fundamentals)',
      'Googliness & Leadership Fitment Round'
    ],
    jobDescription: 'Google is looking for talented software engineers to join our Core Engineering & Cloud teams. You will work on massive scale distributed systems, artificial intelligence, and developer infrastructure.',
    contactPerson: 'Sarah Jenkins (University Recruiter)',
    contactEmail: 'campus-hiring@google.com',
    appliedCount: 142
  },
  {
    id: 'COMP-1002',
    name: 'Microsoft',
    code: 'MSFT',
    industry: 'Product & Cloud',
    website: 'https://careers.microsoft.com',
    role: 'Product Development Engineer',
    ctc: 28.5,
    ctcDisplay: '₹28.5 LPA',
    baseSalary: '₹18.5 LPA',
    location: 'Hyderabad / Noida',
    eligibilityCgpa: 7.5,
    maxBacklogs: 0,
    eligibleDepts: ['CSE', 'IT', 'ECE', 'EEE'],
    status: 'Upcoming',
    driveDate: '2026-08-18',
    deadline: '2026-08-14',
    requiredSkills: ['C# / C++', 'Data Structures', 'OS & Networking', 'Azure / Cloud'],
    hiringRounds: [
      'Online Screening Assessment',
      'Technical Round 1 (Data Structures)',
      'Technical Round 2 (Object-Oriented Design)',
      'AA Round (As-Appropriate Interview)'
    ],
    jobDescription: 'Microsoft India Development Center (MSIDC) is hiring engineers for Azure, Windows Core, and Developer Division teams.',
    contactPerson: 'Rajesh Nair (Sr. Campus Manager)',
    contactEmail: 'india-campus@microsoft.com',
    appliedCount: 198
  },
  {
    id: 'COMP-1003',
    name: 'Amazon',
    code: 'AMZN',
    industry: 'E-Commerce & Cloud',
    website: 'https://amazon.jobs',
    role: 'Systems Analyst & SDE',
    ctc: 44.5,
    ctcDisplay: '₹44.5 LPA',
    baseSalary: '₹20.0 LPA',
    location: 'Bengaluru / Chennai / Hyderabad',
    eligibilityCgpa: 7.5,
    maxBacklogs: 0,
    eligibleDepts: ['CSE', 'IT', 'ECE'],
    status: 'Upcoming',
    driveDate: '2026-08-22',
    deadline: '2026-08-17',
    requiredSkills: ['Java', 'Distributed Systems', 'AWS Services', 'Object Oriented Programming'],
    hiringRounds: [
      'Online Assessment (Coding + Work Simulation)',
      'Technical Round 1 (Problem Solving & Leadership Principles)',
      'Technical Round 2 (System Design & Code Quality)',
      'Bar Raiser Interview'
    ],
    jobDescription: 'Join Amazon AWS & Retail engineering teams. Solve high-concurrency challenges and build services impacting millions of customers.',
    contactPerson: 'Meera Deshmukh (Recruitment Lead)',
    contactEmail: 'aws-campus@amazon.com',
    appliedCount: 230
  },
  {
    id: 'COMP-1004',
    name: 'Goldman Sachs',
    code: 'GS',
    industry: 'Fintech & Investment Banking',
    website: 'https://goldmansachs.com/careers',
    role: 'Quant Analyst & Tech Associate',
    ctc: 24.0,
    ctcDisplay: '₹24.0 LPA',
    baseSalary: '₹16.0 LPA',
    location: 'Bengaluru',
    eligibilityCgpa: 8.5,
    maxBacklogs: 0,
    eligibleDepts: ['CSE', 'IT', 'ECE', 'EEE', 'MECH'],
    status: 'Active Drive',
    driveDate: '2026-08-28',
    deadline: '2026-08-24',
    requiredSkills: ['C++', 'Python', 'Financial Mathematics', 'Algorithms', 'SQL'],
    hiringRounds: [
      'Aptitude & Coding Assessment',
      'Technical Interview 1 (Algorithms & Math)',
      'Technical Interview 2 (Systems & Database)',
      'Partner Round'
    ],
    jobDescription: 'Goldman Sachs Engineering develops technology solutions to drive global financial markets. Looking for strong analytical minds.',
    contactPerson: 'Vikram Ahuja (Campus Talent Acquisition)',
    contactEmail: 'gs-campus@gs.com',
    appliedCount: 94
  },
  {
    id: 'COMP-1005',
    name: 'Qualcomm',
    code: 'QCOM',
    industry: 'Semiconductor & Wireless',
    website: 'https://qualcomm.com/careers',
    role: 'Hardware & Embedded Engineer',
    ctc: 19.5,
    ctcDisplay: '₹19.5 LPA',
    baseSalary: '₹14.0 LPA',
    location: 'Bengaluru / Hyderabad',
    eligibilityCgpa: 7.5,
    maxBacklogs: 0,
    eligibleDepts: ['ECE', 'EEE', 'CSE'],
    status: 'Closed',
    driveDate: '2026-07-15',
    deadline: '2026-07-10',
    requiredSkills: ['Embedded C', 'Verilog / VLSI', 'Computer Architecture', 'RTOS'],
    hiringRounds: [
      'Technical Test (Embedded C & Digital Logic)',
      'Technical Interview 1 (Digital System Design)',
      'Technical Interview 2 (Microcontrollers & C)',
      'HR Interview'
    ],
    jobDescription: 'Work on cutting edge Snapdragon chipsets, 5G modems, and IoT wireless hardware platforms.',
    contactPerson: 'Pooja Reddy (University Hiring)',
    contactEmail: 'qcom-campus@qualcomm.com',
    appliedCount: 112
  },
  {
    id: 'COMP-1006',
    name: 'Tata Motors',
    code: 'TATA',
    industry: 'Automotive & EV Core',
    website: 'https://tatamotors.com/careers',
    role: 'Graduate Engineer Trainee (GET)',
    ctc: 10.5,
    ctcDisplay: '₹10.5 LPA',
    baseSalary: '₹8.0 LPA',
    location: 'Pune / Jamshedpur',
    eligibilityCgpa: 7.0,
    maxBacklogs: 0,
    eligibleDepts: ['MECH', 'EEE', 'ECE', 'CIVIL'],
    status: 'Closed',
    driveDate: '2026-06-28',
    deadline: '2026-06-20',
    requiredSkills: ['Thermodynamics', 'CAD/CAM', 'Vehicle Dynamics', 'EV Batteries'],
    hiringRounds: [
      'Domain Technical Test',
      'Technical Panel Interview',
      'HR & Management Assessment'
    ],
    jobDescription: 'Join Tata Motors EV & Commercial Vehicle engineering division. Pioneering sustainable mobility solutions.',
    contactPerson: 'Anil Kulkarni (GET Program Manager)',
    contactEmail: 'get-hiring@tatamotors.com',
    appliedCount: 175
  }
];

const STORAGE_KEY = 'placementhub_admin_companies';

export const getCompanies = async (filters = {}) => {
  try {
    const response = await api.get('/companies', { params: filters });
    if (response.data && response.data.data && response.data.data.content) {
      const companies = response.data.data.content.map(c => ({
        id: c.id,
        name: c.name,
        code: c.name ? c.name.slice(0, 4).toUpperCase() : 'COMP',
        industry: c.companyType === 'PRODUCT' ? 'Product & Tech' : 'Service & IT',
        website: c.website || '#',
        role: c.role,
        ctc: c.packageCtc || 0,
        ctcDisplay: c.packageCtc ? `₹${c.packageCtc} LPA` : '₹10.0 LPA',
        baseSalary: 'Competitive',
        location: c.location || 'India',
        eligibilityCgpa: c.eligibilityCriteria ? c.eligibilityCriteria.minCgpa : 7.0,
        maxBacklogs: c.eligibilityCriteria ? c.eligibilityCriteria.maxBacklogs : 0,
        eligibleDepts: c.eligibilityCriteria ? c.eligibilityCriteria.allowedBranches : ['CSE', 'IT', 'ECE'],
        status: c.status === 'ACTIVE' ? 'Active Drive' : c.status,
        appliedCount: c.applicationCount || 0,
        description: c.description || ''
      }));
      if (companies.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(companies));
        return companies;
      }
    }
  } catch (error) {
    console.warn('Backend companies API fallback:', error.message);
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    let stored = raw ? JSON.parse(raw) : [];

    // Always merge missing INITIAL_COMPANIES so the full dataset is present
    const existingIds = new Set(stored.map(c => String(c.id)));
    const missing = INITIAL_COMPANIES.filter(c => !existingIds.has(String(c.id)));
    if (missing.length > 0) {
      stored = [...stored, ...missing];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    }
    return stored;
  } catch (err) {
    console.error('Failed to load companies', err);
    return INITIAL_COMPANIES;
  }
};

export const saveCompanies = (companies) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(companies));
  } catch (err) {
    console.error('Failed to save companies', err);
  }
};

export const addCompany = async (companyData) => {
  try {
    const payload = {
      name: companyData.name,
      role: companyData.role,
      companyType: companyData.industry && companyData.industry.toLowerCase().includes('product') ? 'PRODUCT' : 'SERVICE',
      packageCtc: parseFloat(companyData.ctc) || 10.0,
      location: companyData.location,
      website: companyData.website,
      description: companyData.jobDescription || '',
      eligibilityCriteria: {
        minCgpa: parseFloat(companyData.eligibilityCgpa) || 7.0,
        maxBacklogs: parseInt(companyData.maxBacklogs) || 0,
        allowedBranches: Array.isArray(companyData.eligibleDepts) ? companyData.eligibleDepts : ['CSE', 'IT', 'ECE']
      }
    };
    const response = await api.post('/companies', payload);
    if (response.data && response.data.data) {
      return response.data.data;
    }
  } catch (error) {
    console.warn('Backend add company error, using local:', error.message);
  }
  const companies = await getCompanies();
  const newCompany = {
    ...companyData,
    id: `COMP-${Date.now().toString().slice(-4)}`,
    code: companyData.code || companyData.name.slice(0, 4).toUpperCase(),
    appliedCount: 0,
    ctcDisplay: companyData.ctc ? `₹${parseFloat(companyData.ctc).toFixed(1)} LPA` : '₹10.0 LPA',
    hiringRounds: Array.isArray(companyData.hiringRounds) ? companyData.hiringRounds : ['Technical Test', 'Technical Interview', 'HR Round'],
    requiredSkills: Array.isArray(companyData.requiredSkills) ? companyData.requiredSkills : ['Problem Solving']
  };
  const updated = [newCompany, ...companies];
  saveCompanies(updated);
  return newCompany;
};

export const updateCompany = async (id, updatedFields) => {
  try {
    const response = await api.put(`/companies/${id}`, updatedFields);
    if (response.data && response.data.data) {
      return response.data.data;
    }
  } catch (error) {
    console.warn('Backend update company error, using local:', error.message);
  }
  const companies = await getCompanies();
  const index = companies.findIndex((c) => c.id === id || c.id === parseInt(id));
  if (index === -1) return null;
  const current = companies[index];
  const updated = {
    ...current,
    ...updatedFields,
    ctcDisplay: updatedFields.ctc ? `₹${parseFloat(updatedFields.ctc).toFixed(1)} LPA` : current.ctcDisplay
  };
  companies[index] = updated;
  saveCompanies(companies);
  return updated;
};

export const deleteCompany = async (id) => {
  try {
    await api.delete(`/companies/${id}`);
    return true;
  } catch (error) {
    console.warn('Backend delete company error, using local:', error.message);
  }
  const companies = await getCompanies();
  const updated = companies.filter((c) => c.id !== id);
  saveCompanies(updated);
  return true;
};

export const toggleCompanyDriveStatus = async (id, newStatus) => {
  return updateCompany(id, { status: newStatus });
};
