import React, { useState } from 'react';
import '../styles/components.css';

const ResumeUpload = ({ onUpload, onRemove, currentResume }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (file) => {
    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      alert('Please upload a PDF or Word document');
      return;
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    setUploading(true);
    
    // Simulate upload process
    setTimeout(() => {
      setUploading(false);
      onUpload(file);
    }, 2000);
  };

  return (
    <div className="resume-upload">
      <h3>Resume Upload</h3>
      
      {currentResume ? (
        <div className="current-resume">
          <div className="resume-info">
            <span className="file-icon">📄</span>
            <div className="file-details">
              <p className="file-name">{currentResume.name}</p>
              <p className="file-size">{(currentResume.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          </div>
          <button 
            className="btn btn-danger btn-sm"
            onClick={() => onRemove()}
          >
            Remove
          </button>
        </div>
      ) : (
        <div 
          className={`upload-area ${dragActive ? 'drag-active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="upload-content">
            <div className="upload-icon">📁</div>
            <h4>Upload your resume</h4>
            <p>Drag and drop your resume here, or click to browse</p>
            <p className="upload-hint">Supports PDF, DOC, DOCX (Max 5MB)</p>
            
            <input
              type="file"
              id="resume-upload"
              className="file-input"
              accept=".pdf,.doc,.docx"
              onChange={handleFileInput}
              disabled={uploading}
            />
            <label htmlFor="resume-upload" className="btn btn-primary">
              {uploading ? 'Uploading...' : 'Choose File'}
            </label>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
