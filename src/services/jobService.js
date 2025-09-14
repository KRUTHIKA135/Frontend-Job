import api from './api';

// Mock data for development
const mockJobs = [
  {
    id: 1,
    title: 'Senior Software Engineer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    type: 'full-time',
    experience: 'senior',
    salary: '$120,000 - $160,000',
    description: 'We are looking for a Senior Software Engineer to join our growing team. You will be responsible for designing and implementing scalable web applications using modern technologies.',
    requirements: [
      '5+ years of software development experience',
      'Strong proficiency in JavaScript, React, and Node.js',
      'Experience with cloud platforms (AWS, Azure, or GCP)',
      'Knowledge of database design and optimization',
      'Excellent problem-solving and communication skills'
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'AWS', 'PostgreSQL'],
    benefits: 'Health insurance, 401k matching, flexible work hours, remote work options',
    postedDate: '2024-01-18',
    applicationDeadline: '2024-02-18',
    status: 'active',
    applicationCount: 25,
    isRemote: false,
    employerId: 2,
    employerName: 'Jane Smith',
    employerEmail: 'jane.smith@techcorp.com'
  },
  {
    id: 2,
    title: 'Frontend Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    type: 'full-time',
    experience: 'mid',
    salary: '$80,000 - $100,000',
    description: 'Join our dynamic startup team as a Frontend Developer. You will work on building beautiful and responsive user interfaces for our innovative products.',
    requirements: [
      '3+ years of frontend development experience',
      'Proficiency in React, TypeScript, and CSS',
      'Experience with state management libraries (Redux, Zustand)',
      'Knowledge of testing frameworks (Jest, React Testing Library)',
      'Strong attention to detail and user experience'
    ],
    skills: ['React', 'TypeScript', 'CSS', 'Redux', 'Jest'],
    benefits: 'Competitive salary, equity options, unlimited PTO, learning budget',
    postedDate: '2024-01-17',
    applicationDeadline: '2024-02-17',
    status: 'active',
    applicationCount: 18,
    isRemote: true,
    employerId: 2,
    employerName: 'Jane Smith',
    employerEmail: 'jane.smith@techcorp.com'
  },
  {
    id: 3,
    title: 'Backend Developer',
    company: 'DataFlow Systems',
    location: 'New York, NY',
    type: 'contract',
    experience: 'mid',
    salary: '$70 - $90 per hour',
    description: 'We need a skilled Backend Developer to work on our data processing pipeline. This is a 6-month contract position with potential for extension.',
    requirements: [
      '4+ years of backend development experience',
      'Strong knowledge of Python and Django/FastAPI',
      'Experience with databases (PostgreSQL, MongoDB)',
      'Knowledge of containerization (Docker, Kubernetes)',
      'Experience with data processing and ETL pipelines'
    ],
    skills: ['Python', 'Django', 'PostgreSQL', 'Docker', 'Kubernetes'],
    benefits: 'Competitive hourly rate, flexible schedule, remote work options',
    postedDate: '2024-01-16',
    applicationDeadline: '2024-02-16',
    status: 'active',
    applicationCount: 12,
    isRemote: false,
    employerId: 2,
    employerName: 'Jane Smith',
    employerEmail: 'jane.smith@techcorp.com'
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    company: 'CloudTech Solutions',
    location: 'Austin, TX',
    type: 'full-time',
    experience: 'senior',
    salary: '$110,000 - $140,000',
    description: 'We are seeking a DevOps Engineer to help us scale our infrastructure and improve our deployment processes.',
    requirements: [
      '5+ years of DevOps experience',
      'Strong knowledge of AWS services',
      'Experience with Infrastructure as Code (Terraform, CloudFormation)',
      'Knowledge of CI/CD pipelines and automation',
      'Experience with monitoring and logging tools'
    ],
    skills: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'Jenkins'],
    benefits: 'Health insurance, 401k, stock options, professional development',
    postedDate: '2024-01-15',
    applicationDeadline: '2024-02-15',
    status: 'paused',
    applicationCount: 8,
    isRemote: false,
    employerId: 2,
    employerName: 'Jane Smith',
    employerEmail: 'jane.smith@techcorp.com'
  },
  {
    id: 5,
    title: 'UI/UX Designer',
    company: 'DesignStudio',
    location: 'Los Angeles, CA',
    type: 'part-time',
    experience: 'mid',
    salary: '$50,000 - $70,000',
    description: 'Join our creative team as a UI/UX Designer. You will be responsible for creating intuitive and engaging user experiences for our digital products.',
    requirements: [
      '3+ years of UI/UX design experience',
      'Proficiency in design tools (Figma, Sketch, Adobe Creative Suite)',
      'Strong portfolio showcasing user-centered design',
      'Knowledge of design systems and accessibility',
      'Experience with user research and testing'
    ],
    skills: ['Figma', 'Sketch', 'Adobe Creative Suite', 'User Research', 'Prototyping'],
    benefits: 'Flexible schedule, creative freedom, team collaboration',
    postedDate: '2024-01-14',
    applicationDeadline: '2024-02-14',
    status: 'active',
    applicationCount: 15,
    isRemote: false,
    employerId: 2,
    employerName: 'Jane Smith',
    employerEmail: 'jane.smith@techcorp.com'
  }
];

// Job Service Functions
export const jobService = {
  // Get all jobs
  async getAllJobs() {
    try {
      // In real implementation, this would call the backend API
      // const response = await api.get('/jobs');
      // return response.data;
      
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 800));
      return mockJobs;
    } catch (error) {
      throw error;
    }
  },

  // Get featured jobs for homepage
  async getFeaturedJobs() {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 600));
      return mockJobs.slice(0, 3);
    } catch (error) {
      throw error;
    }
  },

  // Get jobs by employer
  async getEmployerJobs() {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockJobs.filter(job => job.employerId === 2);
    } catch (error) {
      throw error;
    }
  },

  // Get recent jobs for admin
  async getRecentJobs() {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 400));
      return mockJobs.slice(0, 5);
    } catch (error) {
      throw error;
    }
  },

  // Get all jobs for admin
  async getAllJobsForAdmin() {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 600));
      return mockJobs.map(job => ({
        ...job,
        approved: true,
        status: job.status === 'active' ? 'active' : 'pending'
      }));
    } catch (error) {
      throw error;
    }
  },

  // Create new job
  async createJob(jobData) {
    try {
      // In real implementation, this would call the backend API
      // const response = await api.post('/jobs', jobData);
      // return response.data;
      
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newJob = {
        id: mockJobs.length + 1,
        ...jobData,
        postedDate: new Date().toISOString().split('T')[0],
        status: 'pending',
        applicationCount: 0,
        employerId: 2,
        employerName: 'Jane Smith',
        employerEmail: 'jane.smith@techcorp.com'
      };
      
      mockJobs.push(newJob);
      return newJob;
    } catch (error) {
      throw error;
    }
  },

  // Update job
  async updateJob(jobId, jobData) {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const index = mockJobs.findIndex(job => job.id === jobId);
      if (index !== -1) {
        mockJobs[index] = { ...mockJobs[index], ...jobData };
        return mockJobs[index];
      }
      throw new Error('Job not found');
    } catch (error) {
      throw error;
    }
  },

  // Update job status
  async updateJobStatus(jobId, status) {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const job = mockJobs.find(job => job.id === jobId);
      if (job) {
        job.status = status;
      }
      return job;
    } catch (error) {
      throw error;
    }
  },

  // Approve job
  async approveJob(jobId) {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const job = mockJobs.find(job => job.id === jobId);
      if (job) {
        job.status = 'active';
        job.approved = true;
      }
      return job;
    } catch (error) {
      throw error;
    }
  },

  // Reject job
  async rejectJob(jobId) {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const job = mockJobs.find(job => job.id === jobId);
      if (job) {
        job.status = 'rejected';
      }
      return job;
    } catch (error) {
      throw error;
    }
  },

  // Delete job
  async deleteJob(jobId) {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const index = mockJobs.findIndex(job => job.id === jobId);
      if (index !== -1) {
        mockJobs.splice(index, 1);
      }
      return true;
    } catch (error) {
      throw error;
    }
  },

  // Bulk update jobs
  async bulkUpdateJobs(jobIds, action) {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      jobIds.forEach(jobId => {
        const job = mockJobs.find(j => j.id === jobId);
        if (job) {
          switch (action) {
            case 'approve':
              job.status = 'active';
              job.approved = true;
              break;
            case 'reject':
              job.status = 'rejected';
              break;
            case 'activate':
              job.status = 'active';
              break;
            case 'pause':
              job.status = 'paused';
              break;
            case 'delete':
              const index = mockJobs.findIndex(j => j.id === jobId);
              if (index !== -1) {
                mockJobs.splice(index, 1);
              }
              break;
          }
        }
      });
      return true;
    } catch (error) {
      throw error;
    }
  },

  // Get dashboard stats
  async getDashboardStats() {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 400));
      
      const employerJobs = mockJobs.filter(job => job.employerId === 2);
      return {
        totalJobs: employerJobs.length,
        activeJobs: employerJobs.filter(job => job.status === 'active').length,
        totalApplications: employerJobs.reduce((sum, job) => sum + job.applicationCount, 0),
        newApplications: 5
      };
    } catch (error) {
      throw error;
    }
  },

  // Get job statistics
  async getJobStats(period = '30days') {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return {
        totalJobs: mockJobs.length,
        newJobs: 3,
        activeJobs: mockJobs.filter(job => job.status === 'active').length,
        pausedJobs: mockJobs.filter(job => job.status === 'paused').length,
        closedJobs: mockJobs.filter(job => job.status === 'closed').length,
        avgApplicationsPerJob: Math.round(mockJobs.reduce((sum, job) => sum + job.applicationCount, 0) / mockJobs.length),
        popularJobType: 'full-time',
        avgTimeToFill: 21,
        mostActiveDay: 'Monday',
        topIndustries: [
          { name: 'Technology', count: 8 },
          { name: 'Design', count: 3 },
          { name: 'DevOps', count: 2 }
        ],
        topCompanies: [
          { name: 'TechCorp Inc.', jobCount: 2 },
          { name: 'StartupXYZ', jobCount: 1 },
          { name: 'DataFlow Systems', jobCount: 1 }
        ]
      };
    } catch (error) {
      throw error;
    }
  }
};

export default jobService;
