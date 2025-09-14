import React, { useState, useEffect } from 'react';
import { jobService, applicationService } from '../../services';
import '../../styles/pages.css';

const EmployerDashboard = () => {
  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
    newApplications: 0
  });
  const [recentJobs, setRecentJobs] = useState([]);
  const [recentApplications, setRecentApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load dashboard statistics
      const dashboardStats = await jobService.getDashboardStats();
      setStats(dashboardStats);

      // Load recent jobs
      const jobs = await jobService.getEmployerJobs();
      setRecentJobs(jobs.slice(0, 5));

      // Load recent applications
      const applications = await applicationService.getEmployerApplications();
      setRecentApplications(applications.slice(0, 5));

    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'status-active';
      case 'paused':
        return 'status-paused';
      case 'closed':
        return 'status-closed';
      default:
        return 'status-default';
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="employer-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Employer Dashboard</h1>
          <p>Manage your job postings and track applications</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3>{stats.totalJobs}</h3>
              <p>Total Jobs</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <h3>{stats.activeJobs}</h3>
              <p>Active Jobs</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📝</div>
            <div className="stat-content">
              <h3>{stats.totalApplications}</h3>
              <p>Total Applications</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🆕</div>
            <div className="stat-content">
              <h3>{stats.newApplications}</h3>
              <p>New Applications</p>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          {/* Recent Jobs */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2>Recent Job Postings</h2>
              <button className="btn btn-primary btn-sm">View All</button>
            </div>
            <div className="jobs-table">
              <table>
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Applications</th>
                    <th>Status</th>
                    <th>Posted Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentJobs.map(job => (
                    <tr key={job.id}>
                      <td>
                        <div className="job-title-cell">
                          <h4>{job.title}</h4>
                          <p>{job.company}</p>
                        </div>
                      </td>
                      <td>
                        <span className="application-count">{job.applicationCount}</span>
                      </td>
                      <td>
                        <span className={`status-badge ${getStatusColor(job.status)}`}>
                          {job.status}
                        </span>
                      </td>
                      <td>{job.postedDate}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn btn-outline btn-sm">View</button>
                          <button className="btn btn-outline btn-sm">Edit</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Applications */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2>Recent Applications</h2>
              <button className="btn btn-primary btn-sm">View All</button>
            </div>
            <div className="applications-list">
              {recentApplications.map(application => (
                <div key={application.id} className="application-item">
                  <div className="application-info">
                    <div className="candidate-info">
                      <h4>{application.candidateName}</h4>
                      <p>{application.candidateEmail}</p>
                    </div>
                    <div className="job-info">
                      <h5>{application.jobTitle}</h5>
                      <p>{application.company}</p>
                    </div>
                  </div>
                  <div className="application-meta">
                    <span className="application-date">{application.appliedDate}</span>
                    <span className={`status-badge ${getStatusColor(application.status)}`}>
                      {application.status}
                    </span>
                  </div>
                  <div className="application-actions">
                    <button className="btn btn-primary btn-sm">Review</button>
                    <button className="btn btn-outline btn-sm">Contact</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="dashboard-section">
            <h2>Quick Actions</h2>
            <div className="quick-actions">
              <button className="action-card">
                <div className="action-icon">➕</div>
                <h3>Post New Job</h3>
                <p>Create a new job posting</p>
              </button>
              <button className="action-card">
                <div className="action-icon">👥</div>
                <h3>Manage Applications</h3>
                <p>Review and manage applications</p>
              </button>
              <button className="action-card">
                <div className="action-icon">📊</div>
                <h3>View Analytics</h3>
                <p>Track your job performance</p>
              </button>
              <button className="action-card">
                <div className="action-icon">⚙️</div>
                <h3>Account Settings</h3>
                <p>Manage your company profile</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
