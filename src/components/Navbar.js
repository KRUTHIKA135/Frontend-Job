import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import NotificationBell from './NotificationBell';
import '../styles/components.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          JobPortal
        </Link>
        
        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <div className="navbar-nav">
            <Link to="/" className={`nav-link ${isActive('/')}`}>
              Home
            </Link>
            
            {/* Job Seeker Links */}
            <div className="nav-dropdown">
              <span className="nav-link dropdown-toggle">Job Seeker</span>
              <div className="dropdown-menu">
                <Link to="/seeker/register" className="dropdown-item">Register</Link>
                <Link to="/seeker/login" className="dropdown-item">Login</Link>
                <Link to="/seeker/profile" className="dropdown-item">Profile</Link>
                <Link to="/seeker/jobs" className="dropdown-item">Find Jobs</Link>
                <Link to="/seeker/applications" className="dropdown-item">My Applications</Link>
              </div>
            </div>
            
            {/* Employer Links */}
            <div className="nav-dropdown">
              <span className="nav-link dropdown-toggle">Employer</span>
              <div className="dropdown-menu">
                <Link to="/employer/dashboard" className="dropdown-item">Dashboard</Link>
                <Link to="/employer/post-job" className="dropdown-item">Post Job</Link>
                <Link to="/employer/manage-jobs" className="dropdown-item">Manage Jobs</Link>
                <Link to="/employer/applications" className="dropdown-item">Applications</Link>
              </div>
            </div>
            
            {/* Admin Links */}
            <div className="nav-dropdown">
              <span className="nav-link dropdown-toggle">Admin</span>
              <div className="dropdown-menu">
                <Link to="/admin/dashboard" className="dropdown-item">Dashboard</Link>
                <Link to="/admin/users" className="dropdown-item">Manage Users</Link>
                <Link to="/admin/jobs" className="dropdown-item">Manage Jobs</Link>
                <Link to="/admin/reports" className="dropdown-item">Reports</Link>
              </div>
            </div>
          </div>
          
          <div className="navbar-actions">
            <NotificationBell />
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
        
        <button 
          className="navbar-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
