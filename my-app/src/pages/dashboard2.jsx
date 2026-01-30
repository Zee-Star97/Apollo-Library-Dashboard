import React, { useState } from 'react';
import './dashboard2.css';
import { logoutUser, getInventoryItems, getProfile } from '../util/api';


// This block of code is to create a popup window for the profile button
const ProfilePopup = ({ userData, onClose }) => {
  if (!userData) return null;
    return (
    <div className="popup-overlay">
      <div className="popup-content">
        <div className="popup-header">
          <h2>Profile</h2>
        </div>
        <div className="popup-details">
          <p><span className="label">Username:</span> {userData.username}</p>
          <p><span className="label">Email:</span> {userData.email}</p>
          <p><span className="label">Role:</span> {userData.role}</p>
        </div>
        <button className="popup-done-button" onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  );
};

const Dashboard = () => {
  
  // Handlers for button actions
  const [showBooks, setShowBooks] = useState(false);
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState('');

  const [userData, setUserData] = useState(null);
  const [showProfilePopup, setShowProfilePopup] = useState(false);

  const handleListBooks = async () => {
    // Checks if the table is already active
    if (showBooks) {
      setShowBooks(false);
    return;
    }

    // Try block to catch errors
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

  // Function for the profile button
  const handleProfile = async () => {
    console.log("Retrieving profile");
    try {
      const response = await getProfile();

      if (response.ok) {
        setUserData(response.data);
        setShowProfilePopup(true);
      } 
      else {
        console.error("Failed to retrieve profile.");
      }
    } catch (err) {
      console.error('Error fetching profile', err);
    }
  };

  // Function to close the popup
  const closePopup = () => {
    setShowProfilePopup(false);
    setUserData(null);
  };

  // Logic to filter books based on user search input
  const searchFilter = filter.toLowerCase();
  const filteredBooks = books.filter((book) => {

    const matchTitle = book.title?.toLowerCase().includes(searchFilter);
    const matchAuthor = book.author?.toLowerCase().includes(searchFilter);
    const matchCategory = book.category?.toLowerCase().includes(searchFilter);

    return matchTitle || matchAuthor || matchCategory;
  });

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
                    {filteredBooks.map((book) => (
                      <tr key={book.id}>
                        <td>{book.id}</td>
                        <td>{book.title}</td>
                        <td>{book.author}</td>
                        <td>{book.category}</td>
                      </tr>
                    ))}

                    {filteredBooks.length === 0 && (
                      <tr>
                        <td colSpan="3" style={{ textAlign: "center" }}>
                          No books found matching "{filter}"
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
      {showProfilePopup && (
        <ProfilePopup userData={userData} onClose={closePopup} />
      )}
    </div>
  );
};

export default Dashboard;