import React from 'react';
import { Link } from 'react-router-dom';
import { FiAlertTriangle, FiHome, FiArrowLeft } from 'react-icons/fi';

/**
 * NotFound component for 404 errors
 * @returns {JSX.Element} NotFound page
 */
const NotFound = () => {
  return (
    <div className="not-found-container" style={styles.container}>
      <div className="not-found-content" style={styles.content}>
        <FiAlertTriangle style={styles.icon} />
        <h1 style={styles.heading}>404 - Page Not Found</h1>
        <p style={styles.message}>
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <div style={styles.actions}>
          <Link to="/" style={styles.homeButton}>
            <FiHome style={styles.buttonIcon} /> Go to Home
          </Link>
          <button 
            onClick={() => window.history.back()} 
            style={styles.backButton}
          >
            <FiArrowLeft style={styles.buttonIcon} /> Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

// Inline styles
const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    fontFamily: 'Arial, sans-serif',
  },
  content: {
    textAlign: 'center',
    maxWidth: '600px',
    padding: '40px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },
  icon: {
    fontSize: '80px',
    color: '#f39c12',
    marginBottom: '20px',
  },
  heading: {
    fontSize: '32px',
    color: '#333',
    marginBottom: '20px',
  },
  message: {
    fontSize: '18px',
    color: '#666',
    lineHeight: '1.6',
    marginBottom: '30px',
  },
  actions: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    flexWrap: 'wrap',
  },
  homeButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '12px 24px',
    backgroundColor: '#3498db',
    color: '#fff',
    borderRadius: '4px',
    textDecoration: 'none',
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
    cursor: 'pointer',
    border: 'none',
  },
  backButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '12px 24px',
    backgroundColor: '#95a5a6',
    color: '#fff',
    borderRadius: '4px',
    textDecoration: 'none',
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
    cursor: 'pointer',
    border: 'none',
  },
  buttonIcon: {
    marginRight: '8px',
  },
};

export default NotFound; 