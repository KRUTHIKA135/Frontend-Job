import React, { useState, useEffect } from 'react';
import { applicationService } from '../../services/applicationService';
import '../../styles/pages.css';

const CandidateApplications = () => {
  const [applications, setApplications] = useState([]);
  const [filteredApplications, setFilteredApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedJob, setSelectedJob] = useState('all');
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [applications, filter, selectedJob]);

  const loadData = async () => {
    try {
      const [applicationsData, jobsData] = await Promise.all([
        applicationService.getEmployerApplications(),
        applicationService.getEmployerJobs()
      ]);
      
      setApplications(applicationsData);
      setJobs(jobsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...applications];

    // Apply status filter
    if (filter !== 'all') {
      filtered = filtered.filter(app => app.status === filter);
    }

    // Apply job filter
    if (selectedJob !== 'all') {
      filtered = filtered.filter(app => app.jobId === selectedJob);
    }

    setFilteredApplications(filtered);
  };

  const handleStatusUpdate = async (applicationId, newStatus) => {
    try {
      await applicationService.updateApplicationStatus(applicationId, newStatus);
      setApplications(prev => 
        prev.map(app => 
          app.id === applicationId ? { ...app, status: newStatus } : app
        )
      );
      alert(`Application status updated to ${newStatus}`);
    } catch (error) {
      console.error('Error updating application status:', error);
      alert('Failed to update application status');
    }
  };

  const handleSendMessage = (candidateEmail) => {
    // Open email client or messaging system
    window.open(`mailto:${candidateEmail}?subject=Regarding Your Job Application`);
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'applied':
        return 'status-applied';
      case 'under_review':
        return 'status-review';
      case 'interview':
        return 'status-interview';
      case 'accepted':
        return 'status-accepted';
      case 'rejected':
        return 'status-rejected';
      default:
        return 'status-default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'applied':
        return '📝';
      case 'under_review':
        return '👀';
      case 'interview':
        return '🤝';
      case 'accepted':
        return '✅';
      case 'rejected':
        return '❌';
      default:
        return '📋';
    }
  };

  if (loading) {
    return <div className="loading">Loading applications...</div>;
  }

  return (
    <div className="candidate-applications-page">
      <div className="container">
        <div className="page-header">
          <h1>Candidate Applications</h1>
          <p>Review and manage job applications from candidates</p>
        </div>

        {/* Filters */}
        <div className="applications-filters">
          <div className="filter-group">
            <label htmlFor="jobFilter">Filter by Job:</label>
            <select
              id="jobFilter"
              value={selectedJob}
              onChange={(e) => setSelectedJob(e.target.value)}
            >
              <option value="all">All Jobs</option>
              {jobs.map(job => (
                <option key={job.id} value={job.id}>
                  {job.title}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-tabs">
            <button 
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({applications.length})
            </button>
            <button 
              className={`filter-tab ${filter === 'applied' ? 'active' : ''}`}
              onClick={() => setFilter('applied')}
            >
              New ({applications.filter(app => app.status === 'applied').length})
            </button>
            <button 
              className={`filter-tab ${filter === 'under_review' ? 'active' : ''}`}
              onClick={() => setFilter('under_review')}
            >
              Under Review ({applications.filter(app => app.status === 'under_review').length})
            </button>
            <button 
              className={`filter-tab ${filter === 'interview' ? 'active' : ''}`}
              onClick={() => setFilter('interview')}
            >
              Interview ({applications.filter(app => app.status === 'interview').length})
            </button>
            <button 
              className={`filter-tab ${filter === 'accepted' ? 'active' : ''}`}
              onClick={() => setFilter('accepted')}
            >
              Accepted ({applications.filter(app => app.status === 'accepted').length})
            </button>
            <button 
              className={`filter-tab ${filter === 'rejected' ? 'active' : ''}`}
              onClick={() => setFilter('rejected')}
            >
              Rejected ({applications.filter(app => app.status === 'rejected').length})
            </button>
          </div>
        </div>

        {/* Applications List */}
        <div className="applications-list">
          {filteredApplications.length === 0 ? (
            <div className="no-applications">
              <h3>No applications found</h3>
              <p>
                {filter === 'all' 
                  ? "No applications have been submitted yet."
                  : `No applications with status "${filter}" found.`
                }
              </p>
            </div>
          ) : (
            filteredApplications.map(application => (
              <div key={application.id} className="application-card">
                <div className="application-header">
                  <div className="candidate-info">
                    <div className="candidate-avatar">
                      {application.candidateName.charAt(0).toUpperCase()}
                    </div>
                    <div className="candidate-details">
                      <h3>{application.candidateName}</h3>
                      <p>{application.candidateEmail}</p>
                      <p>{application.candidatePhone}</p>
                    </div>
                  </div>
                  
                  <div className="application-status">
                    <span className={`status-badge ${getStatusColor(application.status)}`}>
                      {getStatusIcon(application.status)} {application.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <div className="application-content">
                  <div className="job-info">
                    <h4>{application.jobTitle}</h4>
                    <p>{application.company}</p>
                    <span className="job-location">{application.location}</span>
                  </div>

                  <div className="application-details">
                    <div className="detail-row">
                      <span className="detail-label">Applied:</span>
                      <span className="detail-value">{application.appliedDate}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Experience:</span>
                      <span className="detail-value">{application.experience}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Skills:</span>
                      <span className="detail-value">{application.skills.join(', ')}</span>
                    </div>
                  </div>

                  {application.coverLetter && (
                    <div className="cover-letter">
                      <h5>Cover Letter:</h5>
                      <p>{application.coverLetter}</p>
                    </div>
                  )}

                  <div className="resume-section">
                    <h5>Resume:</h5>
                    {application.resume ? (
                      <div className="resume-info">
                        <span className="resume-name">{application.resume.name}</span>
                        <a 
                          href={application.resume.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn btn-outline btn-sm"
                        >
                          View Resume
                        </a>
                      </div>
                    ) : (
                      <p>No resume uploaded</p>
                    )}
                  </div>
                </div>

                <div className="application-actions">
                  <div className="status-actions">
                    <select
                      value={application.status}
                      onChange={(e) => handleStatusUpdate(application.id, e.target.value)}
                      className="status-select"
                    >
                      <option value="applied">Applied</option>
                      <option value="under_review">Under Review</option>
                      <option value="interview">Interview</option>
                      <option value="accepted">Accepted</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                  
                  <div className="action-buttons">
                    <button 
                      className="btn btn-primary btn-sm"
                      onClick={() => handleSendMessage(application.candidateEmail)}
                    >
                      Contact
                    </button>
                    <button className="btn btn-outline btn-sm">
                      View Profile
                    </button>
                    <button className="btn btn-outline btn-sm">
                      Add Note
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateApplications;
