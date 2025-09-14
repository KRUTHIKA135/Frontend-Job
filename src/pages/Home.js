import React from 'react';
import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard';
import { jobService } from '../services/jobService';
import '../styles/pages.css';

const Home = () => {
  const [featuredJobs, setFeaturedJobs] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const loadFeaturedJobs = async () => {
      try {
        const jobs = await jobService.getFeaturedJobs();
        setFeaturedJobs(jobs);
      } catch (error) {
        console.error('Error loading featured jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedJobs();
  }, []);

  const handleApply = (job) => {
    console.log('Applying to job:', job.title);
    // Redirect to login or application form
  };

  const handleViewDetails = (job) => {
    console.log('Viewing job details:', job.title);
    // Navigate to job details page
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Find Your Dream Job</h1>
          <p>Connect with top companies and discover amazing career opportunities</p>
          <div className="hero-actions">
            <Link to="/seeker/register" className="btn btn-primary btn-lg">
              Get Started
            </Link>
            <Link to="/seeker/jobs" className="btn btn-outline btn-lg">
              Browse Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stats-container">
          <div className="stat-item">
            <h3>10,000+</h3>
            <p>Active Jobs</p>
          </div>
          <div className="stat-item">
            <h3>5,000+</h3>
            <p>Companies</p>
          </div>
          <div className="stat-item">
            <h3>50,000+</h3>
            <p>Job Seekers</p>
          </div>
          <div className="stat-item">
            <h3>95%</h3>
            <p>Success Rate</p>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="featured-jobs">
        <div className="container">
          <h2>Featured Jobs</h2>
          <p>Discover the latest opportunities from top companies</p>
          
          {loading ? (
            <div className="loading">Loading featured jobs...</div>
          ) : (
            <div className="jobs-grid">
              {featuredJobs.map(job => (
                <JobCard
                  key={job.id}
                  job={job}
                  onApply={handleApply}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          )}
          
          <div className="text-center">
            <Link to="/seeker/jobs" className="btn btn-primary">
              View All Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of professionals who found their dream jobs with us</p>
          <div className="cta-actions">
            <Link to="/seeker/register" className="btn btn-primary btn-lg">
              Find Jobs
            </Link>
            <Link to="/employer/dashboard" className="btn btn-outline btn-lg">
              Post Jobs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
