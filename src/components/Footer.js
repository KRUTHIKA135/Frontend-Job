import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/components.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>JobPortal</h3>
            <p>Connecting talented professionals with amazing opportunities.</p>
            <div className="social-links">
              <a href="#" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">Facebook</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>For Job Seekers</h4>
            <ul>
              <li><Link to="/seeker/register">Create Account</Link></li>
              <li><Link to="/seeker/jobs">Find Jobs</Link></li>
              <li><Link to="/seeker/applications">My Applications</Link></li>
              <li><Link to="/seeker/profile">Profile</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>For Employers</h4>
            <ul>
              <li><Link to="/employer/dashboard">Dashboard</Link></li>
              <li><Link to="/employer/post-job">Post Job</Link></li>
              <li><Link to="/employer/manage-jobs">Manage Jobs</Link></li>
              <li><Link to="/employer/applications">View Applications</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 JobPortal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
