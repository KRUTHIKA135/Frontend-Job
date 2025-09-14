import React from 'react';
import '../styles/components.css';

const JobCard = ({ job, onApply, onViewDetails }) => {
  const {
    id,
    title,
    company,
    location,
    salary,
    type,
    postedDate,
    description,
    requirements
  } = job;

  return (
    <div className="job-card">
      <div className="job-card-header">
        <h3 className="job-title">{title}</h3>
        <span className="job-type">{type}</span>
      </div>
      
      <div className="job-card-body">
        <div className="job-company">
          <h4>{company}</h4>
          <span className="job-location">{location}</span>
        </div>
        
        <div className="job-salary">
          <span className="salary-amount">{salary}</span>
        </div>
        
        <p className="job-description">
          {description.length > 150 
            ? `${description.substring(0, 150)}...` 
            : description
          }
        </p>
        
        <div className="job-requirements">
          <h5>Requirements:</h5>
          <ul>
            {requirements.slice(0, 3).map((req, index) => (
              <li key={index}>{req}</li>
            ))}
            {requirements.length > 3 && (
              <li>+{requirements.length - 3} more...</li>
            )}
          </ul>
        </div>
        
        <div className="job-meta">
          <span className="posted-date">Posted {postedDate}</span>
        </div>
      </div>
      
      <div className="job-card-footer">
        <button 
          className="btn btn-outline"
          onClick={() => onViewDetails(job)}
        >
          View Details
        </button>
        <button 
          className="btn btn-primary"
          onClick={() => onApply(job)}
        >
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default JobCard;
