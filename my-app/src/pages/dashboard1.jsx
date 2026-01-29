import React, { useState } from 'react';
import './dashboard.css';
import { logoutUser, getInventoryItems } from '../util/api';

const Dashboard = () => {
  // Handlers for button actions
  const [showBooks, setShowBooks] = useState(false);
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState('');

  const handleListBooks = async () => {
    // Checks if the table is already active
    if (showBooks) {
      setShowBooks(false);
    return;
    }

    try {
      console.log("Retrieving book list");
      const response = await getInventoryItems();
    
      // Only continuing if response received
      if (response.ok) {
        setBooks(response.data);
        setShowBooks(true);
      } else {
        console.error("Failed to retrieve books");
      }
    } catch (err) {
    console.error('Error fetching books', err);
    }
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
          <h1 className="dashboard-title">Welcome to your dashboard!</h1>
          <button onClick={handleListBooks} className="books-button">{showBooks ? 'Hide Books' : 'Browse Books'}</button>
          {showBooks && (
            <div className="books-table-container">
              <input
              type="text"
              className="books-filter-input"
              placeholder="Search books..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              />

              <div className="books-table-scroll">
                <table className="books-table">
                  <thead>
                    <tr>
                      <th>Book ID</th>
                      <th>Title</th>
                      <th>Author</th>
                      <th>Category</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books.map((book) => (
                      <tr key={book.id}>
                        <td>{book.id}</td>
                        <td>{book.title}</td>
                        <td>{book.author}</td>
                        <td>{book.category}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;