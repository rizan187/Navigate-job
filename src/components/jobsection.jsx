import React from "react";
import "../styles/main.css";

const JobSection = () => {
  return (
    
    <div className="page-container">
      {/* Search Section */}
      <div className="search-section">
        <h1>Search Jobs</h1>
        <div className="search-form">
          <input type="text" placeholder="Job title" className="search-input" />
          <input type="text" placeholder="Location" className="search-input" />
          <input type="text" placeholder="Expected Salary" className="search-input" />
          <button className="search-button">Search</button>
        </div>
      </div>

      {/* Main Content - Two Columns */}
      <div className="main-content">
        {/* Left: Available Jobs */}
        <div className="jobs-column">
          <h2>Available Jobs</h2>
          <p className="no-jobs-message">
            No jobs found matching your criteria.
          </p>

          {/* Pagination */}
          <div className="pagination">
            <button className="page-btn" disabled>Previous</button>
            <span className="page-info">Page 1</span>
            <button className="page-btn">Next</button>
          </div>
        </div>

        {/* Right: Job Description */}
        <div className="description-column">
          <h2>Job Description</h2>
          <div className="description-box">
            <p>Select a job to view details.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobSection;
