import React, { useState, useEffect } from 'react';
import { FileText, Link as LinkIcon, Folder, Save, Lock } from 'lucide-react';
import { Modal, Input, Select, Button } from '../../../components';
import './LMSModal.css';

const typeOptions = [
  { value: 'PDF Notes', label: 'PDF Notes Document' },
  { value: 'Document', label: 'Word / Text Document' },
  { value: 'Video Tutorial', label: 'Video Lecture Link' },
  { value: 'Question Sheet', label: 'Practice Question Sheet' },
];

const categoryOptions = [
  { value: 'Data Structures', label: 'Data Structures & Algorithms' },
  { value: 'System Design', label: 'System Design & Architecture' },
  { value: 'Web Development', label: 'Web Development & Frameworks' },
  { value: 'HR Interview', label: 'HR & Behavioral Interview' },
  { value: 'Aptitude & Reasoning', label: 'Quantitative Aptitude' },
];

const accessOptions = [
  { value: 'Free', label: 'Free (All Students)' },
  { value: 'Verified Students', label: 'Verified Students Only' },
];

export const ResourceModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const isEdit = Boolean(initialData);

  const [formData, setFormData] = useState({
    title: '',
    type: 'PDF Notes',
    category: 'Data Structures',
    accessLevel: 'Free',
    fileUrl: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        type: initialData.type || 'PDF Notes',
        category: initialData.category || 'Data Structures',
        accessLevel: initialData.accessLevel || 'Free',
        fileUrl: initialData.fileUrl || ''
      });
    } else {
      setFormData({
        title: '',
        type: 'PDF Notes',
        category: 'Data Structures',
        accessLevel: 'Free',
        fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.fileUrl.trim()) {
      alert('Resource Title and File URL are required.');
      return;
    }
    onSubmit(formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? `Edit Resource — ${initialData?.title}` : 'Upload New Study Resource'}
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={handleSubmit}>
            {isEdit ? 'Save Changes' : 'Upload Resource'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="lms-modal-body">
        <Input
          label="Resource Title *"
          placeholder="e.g. Ultimate DSA 450 Problems Sheet"
          leftIcon={<FileText size={16} />}
          value={formData.title}
          onChange={handleChange('title')}
          required
        />

        <div className="lms-form-grid-2">
          <Select
            label="Resource Format"
            options={typeOptions}
            value={formData.type}
            onChange={handleChange('type')}
          />
          <Select
            label="Subject / Category"
            options={categoryOptions}
            value={formData.category}
            onChange={handleChange('category')}
          />
        </div>

        <Select
          label="Access Level"
          options={accessOptions}
          value={formData.accessLevel}
          onChange={handleChange('accessLevel')}
        />

        <Input
          label="File Link / Video URL *"
          placeholder="https://..."
          leftIcon={<LinkIcon size={16} />}
          value={formData.fileUrl}
          onChange={handleChange('fileUrl')}
          required
        />
      </form>
    </Modal>
  );
};

export default ResourceModal;
