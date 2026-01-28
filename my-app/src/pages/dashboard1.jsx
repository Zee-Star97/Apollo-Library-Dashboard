import React from 'react';
import './dashboard.css';
import { logoutUser } from '../util/api';

const Dashboard = () => {
  // Handlers for button actions
  const handleListBooks = () => {
    console.log("Retrieving book list");
    // NEEDS API LOGIC
  };

  const handleProfile = () => {
    console.log("Retrieving profile");
    // NEEDS API LOGIC
  };

  return (
    <div>
      {/* Top navigation header with Profile left, Logout right */}
      <header className="header-nav">
        <h1 className='header-text'>Streeling University Library</h1>
        <button onClick={handleProfile} className="profile-button">Profile</button>
        <button onClick={logoutUser} className="logout-button">Logout</button>
      </header>

      {/* Main dashboard content */}
      <main>
        <div className="dashboard-content">
          <h1 className="dashboard-title">User Dashboard</h1>
          <p className="welcome-text">Welcome to your dashboard!</p>
          <button onClick={handleListBooks} className="books-button">Browse Books</button>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;