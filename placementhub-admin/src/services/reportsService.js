import api from './api';

// Reports Data & Calculations Service

export const getDepartmentPlacementReport = () => [
  { dept: 'Computer Science (CSE)', total: 350, placed: 320, rate: '91.4%', avgCtc: '₹14.2 LPA', maxCtc: '₹44.5 LPA' },
  { dept: 'Information Tech (IT)', total: 240, placed: 210, rate: '87.5%', avgCtc: '₹12.8 LPA', maxCtc: '₹32.0 LPA' },
  { dept: 'Electronics (ECE)', total: 220, placed: 180, rate: '81.8%', avgCtc: '₹10.5 LPA', maxCtc: '₹28.5 LPA' },
  { dept: 'Electrical (EEE)', total: 140, placed: 95, rate: '67.8%', avgCtc: '₹8.6 LPA', maxCtc: '₹24.0 LPA' },
  { dept: 'Mechanical (MECH)', total: 150, placed: 82, rate: '54.6%', avgCtc: '₹7.2 LPA', maxCtc: '₹10.5 LPA' },
  { dept: 'Civil Eng (CIVIL)', total: 120, placed: 60, rate: '50.0%', avgCtc: '₹6.5 LPA', maxCtc: '₹9.0 LPA' },
];

export const getCompanyHiringReport = () => [
  { company: 'Amazon', industry: 'E-Commerce & Cloud', offers: 42, highestCtc: '₹44.5 LPA', avgCtc: '₹28.0 LPA' },
  { company: 'Google Inc.', industry: 'Product & Tech', offers: 28, highestCtc: '₹32.0 LPA', avgCtc: '₹25.0 LPA' },
  { company: 'Microsoft', industry: 'Product & Cloud', offers: 35, highestCtc: '₹28.5 LPA', avgCtc: '₹22.0 LPA' },
  { company: 'Goldman Sachs', industry: 'Fintech', offers: 18, highestCtc: '₹24.0 LPA', avgCtc: '₹18.5 LPA' },
  { company: 'Qualcomm', industry: 'Semiconductor', offers: 24, highestCtc: '₹19.5 LPA', avgCtc: '₹15.0 LPA' },
  { company: 'Tata Motors', industry: 'Automotive Core', offers: 30, highestCtc: '₹10.5 LPA', avgCtc: '₹8.5 LPA' },
];

export const getSalaryPackageDistribution = () => [
  { tier: 'Dream Package (> ₹25 LPA)', count: 105, percentage: 15.4, color: '#10b981' },
  { tier: 'Super Dream (₹15 - ₹25 LPA)', count: 240, percentage: 35.3, color: '#6366f1' },
  { tier: 'High Target (₹10 - ₹15 LPA)', count: 215, percentage: 31.6, color: '#3b82f6' },
  { tier: 'Standard Core (< ₹10 LPA)', count: 120, percentage: 17.7, color: '#f59e0b' },
];

// REST API exports
export const exportPlacementCsv = async () => {
  try {
    const response = await api.get('/reports/export/csv', {
      responseType: 'blob',
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'placement_report.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
    return { success: true };
  } catch (error) {
    console.warn('CSV export fallback:', error.message);
    return { success: false, message: 'CSV export failed, backend unavailable' };
  }
};

export const downloadStudentPdf = async (studentId) => {
  try {
    const response = await api.get(`/reports/student/${studentId}/pdf`, {
      responseType: 'blob',
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `student_${studentId}_profile.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    return { success: true };
  } catch (error) {
    console.warn('PDF download fallback:', error.message);
    return { success: false, message: 'PDF generation failed, backend unavailable' };
  }
};
