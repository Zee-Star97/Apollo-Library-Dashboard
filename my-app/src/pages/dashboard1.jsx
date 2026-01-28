import React from 'react';
import './dashboard.css';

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
      <header className="h2">
        <h1 className="h2">User Dashboard</h1>
        <p className="h2">Welcome to your dashboard!</p>
      </header>

      <main className="h2">
        <button
          onClick={handleListBooks}
          className="button"
        >
          List Books
        </button>

        <button
          onClick={handleProfile}
          className="button"
        >
          Profile
        </button>
      </main>
    </div>
  );
};

export default Dashboard;