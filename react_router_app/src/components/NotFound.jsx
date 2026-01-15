import React from 'react';
import { useNavigate } from 'react-router';
import './NotFound.css'; // Import the CSS file

const NotFound = () => {
  const navigate = useNavigate();
  
  return (
    <div className="not-found-container">
      <h1>Page Not Found</h1>
      <p>The page you are looking for doesn't exist.</p>
      <button className="not-found-button" onClick={() => navigate('/')}>
        Go to Home
      </button>
    </div>
  );
}

export default NotFound;
