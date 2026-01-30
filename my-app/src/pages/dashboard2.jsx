import React, { useState, useEffect } from 'react';
import './dashboard2.css'; // Importing the styling for the page
import { logoutUser, getInventoryItems, getProfile, createInventoryItem, updateInventoryItem, deleteInventoryItem, getInventoryItem } from '../util/api'; // Importing necessary APIs for functions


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


// This block of code is for the Delete Book popup and functionality
const DeleteBookPopup = ({ onClose, refreshBooks }) => {
  const [bookId, setBookId] = useState('');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('');

  // When an ID is entered, the specific book's details are retrieved
  useEffect(() => {
    const fetchBookDetails = async () => {
      // Clear data if ID is empty
      if (!bookId) {
        setTitle('');
        setAuthor('');
        setCategory('');
        return;
      }

      // Try block to return the book details
      try {
        const response = await getInventoryItem(bookId);
        if (response.ok && response.data && response.data.length > 0) {
          const book = response.data[0];
          setTitle(book.title || '');
          setAuthor(book.author || '');
          setCategory(book.category || '');
        } 
        
        else {
          // If no book matches the ID, clear data
          setTitle('');
          setAuthor('');
          setCategory('');
        }
      } catch (err) {
        console.error("Error fetching book details for delete:", err);
      }
    };

    fetchBookDetails();
  }, [bookId]);

  const handleDelete = async () => {
    // Warn user if no ID is given
    if (!bookId) {
      alert("Please enter a Book ID to delete.");
      return;
    }

    // Warning to confirm deletion
    if (!window.confirm(`Are you sure you want to delete "${title || 'this book'}"?`)) {
      return;
    }

    // Try block to remove book from database
    try {
      const response = await deleteInventoryItem(bookId);

      if (response.ok) {
        console.log("Book deleted successfully");
        if (refreshBooks) 
          refreshBooks();
        onClose();
      } 
      
      else {
        console.error("Failed to delete book");
        alert("Failed to delete book. Check ID or permissions.");
      }
    } catch (err) {
      console.error('Error deleting book', err);
      alert("An error occurred while deleting the book.");
    }
  };

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <div className="popup-header">
          <h2>Delete Book</h2>
        </div>
        {/* Fields within the Delete Book popup */}
        <div className="popup-details">

          <label className="popup-label">Book ID <span style={{fontSize:'0.8em', color:'#888'}}>(Required)</span></label>
          <input 
            className="popup-input" 
            value={bookId} 
            type="number"
            onChange={(e) => setBookId(e.target.value)}
            placeholder="Enter ID of book to delete"
          />

          <label className="popup-label">Title</label>
          <input 
            className="popup-input" 
            value={title} 
            readOnly // All data fields are just for verification, so they are set to read only 
            style={{ opacity: 0.7, cursor: 'not-allowed' }}
            placeholder="Title will appear here..."
          />

          <label className="popup-label">Author</label>
          <input 
            className="popup-input" 
            value={author} 
            readOnly 
            style={{ opacity: 0.7, cursor: 'not-allowed' }}
            placeholder="Author will appear here..."
          />

          <label className="popup-label">Category</label>
          <input 
            className="popup-input" 
            value={category} 
            readOnly 
            style={{ opacity: 0.7, cursor: 'not-allowed' }}
            placeholder="Category will appear here..."
          />

        </div>
        <div style={{display: 'flex', justifyContent: 'flex-end', gap: '10px'}}>
            <button className="popup-done-button" style={{backgroundColor: '#5f6368'}} onClick={onClose}>
              Cancel
            </button>
            {/* Red delete button for dramatic effect of course */}
            <button className="popup-done-button" style={{backgroundColor: '#d93025'}} onClick={handleDelete}> 
              Delete
            </button>
        </div>
      </div>
    </div>
  );
};


// This block of code is for the Update Book popup and functionality
const UpdateBookPopup = ({ onClose, refreshBooks }) => {
  const [bookId, setBookId] = useState('');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = async () => {
    // Making sure a book id is provided
    if (!bookId) {
      alert("Please enter a Book ID to update.");
      return;
    }

    // Individually passing item data components, as some can be left blank
    const itemData = {};
    if (title) itemData.title = title;
    if (author) itemData.author = author;
    if (category) itemData.category_name = category;

    // Warning if no updates are provided
    if (Object.keys(itemData).length === 0) {
        alert("Please fill in at least one field to update.");
        return;
    }

    // Try block to update database
    try {
      const response = await updateInventoryItem(bookId, itemData);

      if (response.ok) {
        console.log("Book updated successfully");
        // Immediately refreshing book list
        if (refreshBooks) 
            refreshBooks(); 
        onClose(); 
      } 
      
      else {
        console.error("Failed to update book");
        alert("Failed to update book. Please check the ID and try again.");
      }

    } catch (err) {
      console.error('Error updating book', err);
      alert("An error occurred while updating the book.");
    }
  };

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <div className="popup-header">
          <h2>Update Book</h2>
        </div>
        {/* All of the input fields for the popup */}
        <div className="popup-details">

          <label className="popup-label">Book ID <span style={{fontSize:'0.8em', color:'#888'}}>(Required)</span></label>
          <input 
            className="popup-input" 
            value={bookId} 
            type="number"
            onChange={(e) => setBookId(e.target.value)}
            placeholder="Enter ID of book to update"
          />

          <label className="popup-label">New Title</label>
          <input 
            className="popup-input" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter new title (optional)"
          />

          <label className="popup-label">New Author</label>
          <input 
            className="popup-input" 
            value={author} 
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter new author (optional)"
          />

          <label className="popup-label">New Category</label>
          <input 
            className="popup-input" 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Enter new category (optional)"
          />

        </div>
        <div style={{display: 'flex', justifyContent: 'flex-end', gap: '10px'}}>
            <button className="popup-done-button" style={{backgroundColor: '#5f6368'}} onClick={onClose}>
              Cancel
            </button>
            <button className="popup-done-button" onClick={handleSubmit}>
              Update
            </button>
        </div>
      </div>
    </div>
  );
};



// This block of code is to create the Add Book popup and functionality
const AddBookPopup = ({ onClose, refreshBooks }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = async () => {
    // Checking that input is provided
    if (!title || !author || !category) {
      alert("Please fill in all fields");
      return;
    }

    // Try block to attempt to add book to database
    try {
      const bookData = { 
        title, 
        author, 
        category_name: category 
      };
      
      const response = await createInventoryItem(bookData);

      if (response.ok) {
        console.log("Book added successfully");
        // Refreshing the books immediately
        if(refreshBooks) 
            refreshBooks(); 
        onClose(); 
      } 

      else {
        console.error("Failed to add book");
        alert("Failed to add book. Please try again.");
      }

    } catch (err) {
      console.error('Error adding book', err);
    }
  };

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <div className="popup-header">
          <h2>Add New Book</h2>
        </div>
        <div className="popup-details">
          
          <label className="popup-label">Title</label>
          <input 
            className="popup-input" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter book title"
          />

          <label className="popup-label">Author</label>
          <input 
            className="popup-input" 
            value={author} 
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter author name"
          />

          <label className="popup-label">Category</label>
          <input 
            className="popup-input" 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Enter category (e.g. Fiction)"
          />

        </div>
        {/* Adding both the Done button and a Cancel button */}
        <div style={{display: 'flex', justifyContent: 'flex-end', gap: '10px'}}>
            <button className="popup-done-button" style={{backgroundColor: '#5f6368'}} onClick={onClose}>
              Cancel
            </button>
            <button className="popup-done-button" onClick={handleSubmit}>
              Done
            </button>
        </div>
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
 
  // State handlers specifically for button popup windows
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const [showAddBookPopup, setShowAddBookPopup] = useState(false);
  const [showUpdateBookPopup, setShowUpdateBookPopup] = useState(false);
  const [showDeleteBookPopup, setShowDeleteBookPopup] = useState(false);

  const handleListBooks = async () => {
    // Handler for displaying books
    if (showBooks) {
      setShowBooks(false);
      return;
    }
    await fetchBooks();
    setShowBooks(true);
  };

  // Function to explicitly fetch data
  const fetchBooks = async () => {
    try {
      console.log("Retrieving book list");
      const response = await getInventoryItems();
      if (response.ok) {
        setBooks(response.data);
      } else {
        console.error("Failed to retrieve books");
      }
    } catch (err) {
      console.error('Error fetching books', err);
    }
  }

  // Function to retrieve user profile data
  const handleProfile = async () => {
    console.log("Retrieving profile");
    try {
      const response = await getProfile();
      if (response.ok) {
        setUserData(response.data);
        setShowProfilePopup(true);
      } else {
        console.error("Failed to retrieve profile.");
      }
    } catch (err) {
      console.error('Error fetching profile', err);
    }
  };

  // Closing profile popup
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
      <header className="header-nav">
        <h1 className='header-text'>Streeling University Library</h1>
        <button onClick={handleProfile} className="profile-button">Profile</button>
        <button onClick={logoutUser} className="logout-button">Logout</button>
      </header>

      <main>
        <div className="dashboard-content">
          <h1 className="dashboard-title">Welcome to your dashboard!</h1>
           <div className="button-row">

                {/* onClick Handler for Browse Books button */}
                <button onClick={handleListBooks} className="action-button">
                  {showBooks ? 'Hide Books' : 'Browse Books'}
                </button>
                
                {/* onClick handler for Add Book button */}
                <button 
                  className="action-button" 
                  onClick={() => setShowAddBookPopup(true)}
                >
                  Add Book
                </button>

                {/* onClick handler for Update Book button */}
                <button 
                  className="action-button"
                  onClick={() => setShowUpdateBookPopup(true)}
                >
                  Update Book
                </button>

                {/* onClick handler for Delete Book button */}
                <button 
                  className="action-button"
                  onClick={() => setShowDeleteBookPopup(true)}
                >
                  Delete Book
                </button>

            </div>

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
                        <td colSpan="4" style={{ textAlign: "center" }}>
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

      {/* Rendering the Profile Popup */}
      {showProfilePopup && (
        <ProfilePopup userData={userData} onClose={closePopup} />
      )}

      {/* Rendering the Add Book Popup */}
      {showAddBookPopup && (
        <AddBookPopup 
            onClose={() => setShowAddBookPopup(false)} 
            refreshBooks={showBooks ? fetchBooks : null} 
        />
      )}

      {/* Rendering the Update Book popup */}
      {showUpdateBookPopup && (
        <UpdateBookPopup 
            onClose={() => setShowUpdateBookPopup(false)} 
            refreshBooks={showBooks ? fetchBooks : null} 
        />
      )}

      {/* Rendering the Delete Book Popup */}
      {showDeleteBookPopup && (
        <DeleteBookPopup 
            onClose={() => setShowDeleteBookPopup(false)} 
            refreshBooks={showBooks ? fetchBooks : null} 
        />
      )}

    </div>
  );
};

export default Dashboard;