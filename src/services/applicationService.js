import api from './api';

// Mock data for development
const mockApplications = [
  {
    id: 1,
    jobId: 1,
    jobTitle: 'Senior Software Engineer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    candidateId: 1,
    candidateName: 'John Doe',
    candidateEmail: 'john.doe@email.com',
    candidatePhone: '+1-555-0123',
    status: 'applied',
    appliedDate: '2024-01-19',
    experience: '5 years',
    skills: ['JavaScript', 'React', 'Node.js', 'AWS'],
    coverLetter: 'I am excited to apply for the Senior Software Engineer position at TechCorp. With my 5+ years of experience in full-stack development, I believe I would be a great fit for your team.',
    resume: {
      name: 'John_Doe_Resume.pdf',
      url: '/resumes/john_doe_resume.pdf',
      size: 1024000
    },
    notes: '',
    salary: '$120,000 - $160,000',
    jobType: 'full-time'
  },
  {
    id: 2,
    jobId: 2,
    jobTitle: 'Frontend Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    candidateId: 1,
    candidateName: 'John Doe',
    candidateEmail: 'john.doe@email.com',
    candidatePhone: '+1-555-0123',
    status: 'under_review',
    appliedDate: '2024-01-18',
    experience: '5 years',
    skills: ['React', 'TypeScript', 'CSS', 'Redux'],
    coverLetter: 'I am very interested in the Frontend Developer position at StartupXYZ. I have extensive experience with React and TypeScript, and I am excited about the opportunity to work remotely.',
    resume: {
      name: 'John_Doe_Resume.pdf',
      url: '/resumes/john_doe_resume.pdf',
      size: 1024000
    },
    notes: 'Strong technical background, good communication skills',
    salary: '$80,000 - $100,000',
    jobType: 'full-time'
  },
  {
    id: 3,
    jobId: 3,
    jobTitle: 'Backend Developer',
    company: 'DataFlow Systems',
    location: 'New York, NY',
    candidateId: 1,
    candidateName: 'John Doe',
    candidateEmail: 'john.doe@email.com',
    candidatePhone: '+1-555-0123',
    status: 'interview',
    appliedDate: '2024-01-17',
    experience: '5 years',
    skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
    coverLetter: 'I am applying for the Backend Developer position at DataFlow Systems. My experience with Python and data processing makes me a strong candidate for this role.',
    resume: {
      name: 'John_Doe_Resume.pdf',
      url: '/resumes/john_doe_resume.pdf',
      size: 1024000
    },
    notes: 'Scheduled for technical interview next week',
    salary: '$70 - $90 per hour',
    jobType: 'contract'
  },
  {
    id: 4,
    jobId: 1,
    jobTitle: 'Senior Software Engineer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    candidateId: 4,
    candidateName: 'Alice Johnson',
    candidateEmail: 'alice.johnson@email.com',
    candidatePhone: '+1-555-0126',
    status: 'accepted',
    appliedDate: '2024-01-16',
    experience: '7 years',
    skills: ['JavaScript', 'React', 'Node.js', 'AWS', 'MongoDB'],
    coverLetter: 'I am thrilled to apply for the Senior Software Engineer position. With my 7 years of experience and strong background in modern web technologies, I am confident I can contribute significantly to your team.',
    resume: {
      name: 'Alice_Johnson_Resume.pdf',
      url: '/resumes/alice_johnson_resume.pdf',
      size: 1200000
    },
    notes: 'Excellent candidate, offered position',
    salary: '$120,000 - $160,000',
    jobType: 'full-time'
  },
  {
    id: 5,
    jobId: 2,
    jobTitle: 'Frontend Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    candidateId: 5,
    candidateName: 'Bob Wilson',
    candidateEmail: 'bob.wilson@email.com',
    candidatePhone: '+1-555-0127',
    status: 'rejected',
    appliedDate: '2024-01-15',
    experience: '2 years',
    skills: ['HTML', 'CSS', 'JavaScript'],
    coverLetter: 'I am applying for the Frontend Developer position. While I am relatively new to React, I am eager to learn and grow in this role.',
    resume: {
      name: 'Bob_Wilson_Resume.pdf',
      url: '/resumes/bob_wilson_resume.pdf',
      size: 800000
    },
    notes: 'Not enough React experience for this role',
    salary: '$80,000 - $100,000',
    jobType: 'full-time'
  }
];

// Application Service Functions
export const applicationService = {
  // Get user applications
  async getUserApplications() {
    try {
      // In real implementation, this would call the backend API
      // const response = await api.get('/applications/user');
      // return response.data;
      
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 600));
      return mockApplications.filter(app => app.candidateId === 1);
    } catch (error) {
      throw error;
    }
  },

  // Get employer applications
  async getEmployerApplications() {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockApplications;
    } catch (error) {
      throw error;
    }
  },

  // Get recent applications for admin
  async getRecentApplications() {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 400));
      return mockApplications.slice(0, 5);
    } catch (error) {
      throw error;
    }
  },

  // Get employer jobs for applications
  async getEmployerJobs() {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 300));
      return [
        { id: 1, title: 'Senior Software Engineer' },
        { id: 2, title: 'Frontend Developer' },
        { id: 3, title: 'Backend Developer' }
      ];
    } catch (error) {
      throw error;
    }
  },

  // Apply for job
  async applyForJob(jobId, applicationData) {
    try {
      // In real implementation, this would call the backend API
      // const response = await api.post('/applications', { jobId, ...applicationData });
      // return response.data;
      
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newApplication = {
        id: mockApplications.length + 1,
        jobId,
        ...applicationData,
        status: 'applied',
        appliedDate: new Date().toISOString().split('T')[0],
        candidateId: 1,
        candidateName: 'John Doe',
        candidateEmail: 'john.doe@email.com',
        candidatePhone: '+1-555-0123'
      };
      
      mockApplications.push(newApplication);
      return newApplication;
    } catch (error) {
      throw error;
    }
  },

  // Update application status
  async updateApplicationStatus(applicationId, status) {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const application = mockApplications.find(app => app.id === applicationId);
      if (application) {
        application.status = status;
      }
      return application;
    } catch (error) {
      throw error;
    }
  },

  // Withdraw application
  async withdrawApplication(applicationId) {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const index = mockApplications.findIndex(app => app.id === applicationId);
      if (index !== -1) {
        mockApplications.splice(index, 1);
      }
      return true;
    } catch (error) {
      throw error;
    }
  },

  // Get application statistics
  async getApplicationStats(period = '30days') {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const totalApplications = mockApplications.length;
      const applied = mockApplications.filter(app => app.status === 'applied').length;
      const underReview = mockApplications.filter(app => app.status === 'under_review').length;
      const interview = mockApplications.filter(app => app.status === 'interview').length;
      const accepted = mockApplications.filter(app => app.status === 'accepted').length;
      const rejected = mockApplications.filter(app => app.status === 'rejected').length;
      
      return {
        totalApplications,
        newApplications: 3,
        applied,
        underReview,
        interview,
        accepted,
        rejected,
        conversionRate: accepted / totalApplications,
        interviewRate: interview / totalApplications,
        hireRate: accepted / totalApplications,
        avgApplicationsPerJob: Math.round(totalApplications / 5) // Assuming 5 jobs
      };
    } catch (error) {
      throw error;
    }
  }
};

export default applicationService;
