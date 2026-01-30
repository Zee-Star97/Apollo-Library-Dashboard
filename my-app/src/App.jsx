import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // The structure for navigation
import Login from './Login'; // Import the login page
import Dashboard1 from './pages/dashboard1'; //Import the user dashboard page
import Dashboard2 from './pages/dashboard2'; // Import the librarian dashboard page

// Authorisation check to prevent manual JWT bypass
const RequireAuth = ({ children }) => {
  const token = localStorage.getItem('access_token');
  if (!token) {
    window.location.href = '/';
    console.log("Authentication failed, returning to login..")
  }
  return children;
};


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard1" element={<RequireAuth> <Dashboard1 /> </RequireAuth>} />
        <Route path="/dashboard2" element={<RequireAuth> <Dashboard2 /> </RequireAuth>} />
      </Routes>
    </Router>
  );
}

export default App;