import React, { useState } from 'react';
import { Upload, FileSpreadsheet, Download, CheckCircle2 } from 'lucide-react';
import { Modal, Button, Table } from '../../../components';
import './BulkUploadModal.css';

// Mock Parsed Data Preview for demonstration
const mockParsedSample = [
  { usn: '1PH22CS101', name: 'Tanvi Agarwal', email: 'tanvi.a@placementhub.edu', department: 'CSE', cgpa: '8.9', status: 'Unplaced', skills: 'Java, React, SQL' },
  { usn: '1PH22IT102', name: 'Devendra Rao', email: 'dev.rao@placementhub.edu', department: 'IT', cgpa: '8.2', status: 'In Process', skills: 'Python, Django' },
  { usn: '1PH22EC103', name: 'Ishita Sharma', email: 'ishita.s@placementhub.edu', department: 'ECE', cgpa: '9.1', status: 'Placed', skills: 'C++, VLSI, Embedded' },
  { usn: '1PH22CS104', name: 'Rahul Deshmukh', email: 'rahul.d@placementhub.edu', department: 'CSE', cgpa: '7.8', status: 'Unplaced', skills: 'Node.js, MongoDB' },
];

export const BulkUploadModal = ({ isOpen, onClose, onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [parsedData, setParsedData] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (selectedFile) => {
    if (!selectedFile) return;
    setFile(selectedFile);
    setIsProcessing(true);

    // Simulate CSV parsing
    setTimeout(() => {
      setParsedData(mockParsedSample);
      setIsProcessing(false);
    }, 600);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleDownloadTemplate = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,usn,name,email,phone,department,batch,cgpa,backlogs,status,skills\n1PH22CS099,Sample Student,sample@placementhub.edu,+91 9876543210,CSE,2026,8.5,0,Unplaced,"Java, React"';
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'placementhub_students_sample.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImportSubmit = () => {
    if (parsedData.length === 0) return;
    onUploadSuccess(parsedData);
    setFile(null);
    setParsedData([]);
    onClose();
  };

  const tableColumns = [
    { key: 'usn', title: 'USN' },
    { key: 'name', title: 'Student Name' },
    { key: 'email', title: 'Email' },
    { key: 'department', title: 'Dept' },
    { key: 'cgpa', title: 'CGPA' },
    { key: 'skills', title: 'Skills' },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Bulk Import Student Records (CSV / Excel)"
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            disabled={parsedData.length === 0 || isProcessing}
            leftIcon={<Upload size={16} />}
            onClick={handleImportSubmit}
          >
            Import {parsedData.length} Student Records
          </Button>
        </>
      }
    >
      <div className="bulk-upload-container">
        {/* Sample Template Bar */}
        <div className="bulk-sample-download">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileSpreadsheet size={18} />
            <span>Need the correct CSV formatting template?</span>
          </div>
          <Button variant="ghost" size="sm" leftIcon={<Download size={14} />} onClick={handleDownloadTemplate}>
            Download Sample CSV
          </Button>
        </div>

        {/* Drag & Drop Zone */}
        <div
          className={`bulk-drop-zone ${dragActive ? 'drag-active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById('csvFileInput')?.click()}
        >
          <input
            id="csvFileInput"
            type="file"
            accept=".csv, .xlsx, .xls"
            style={{ display: 'none' }}
            onChange={(e) => e.target.files?.[0] && handleFileChange(e.target.files[0])}
          />
          <div className="bulk-drop-icon">
            <Upload size={24} />
          </div>
          <div>
            <div className="bulk-drop-title">
              {file ? file.name : 'Click or Drag & Drop student CSV/Excel file here'}
            </div>
            <div className="bulk-drop-sub">Supports .csv, .xlsx files up to 10MB</div>
          </div>
        </div>

        {/* File Parsing Progress & Preview */}
        {isProcessing && (
          <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-secondary)' }}>
            Parsing CSV data file...
          </div>
        )}

        {parsedData.length > 0 && !isProcessing && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 600 }}>
              <span style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <CheckCircle2 size={16} /> Successfully parsed {parsedData.length} student records for import
              </span>
            </div>

            <div className="bulk-preview-table-wrapper" style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                    {tableColumns.map(col => (
                      <th key={col.key} style={{ padding: '0.5rem 0.75rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                        {col.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {parsedData.map((row, idx) => (
                    <tr key={row.usn || idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      {tableColumns.map(col => (
                        <td key={col.key} style={{ padding: '0.5rem 0.75rem', fontSize: '0.8125rem', color: 'var(--text-primary)' }}>
                          {col.render ? col.render(row) : row[col.key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default BulkUploadModal;
