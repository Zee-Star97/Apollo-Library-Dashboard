import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // The structure for navigation
import Login from './Login'; // Import the login page
import Dashboard1 from './pages/dashboard1'; //Import the user dashboard page

// Authorisation check to prevent manual JWT bypass
const RequireAuth = ({ children }) => {
  const token = localStorage.getItem('access_token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  console.log("Authentication failed, returning to login..")
  return children;
};


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard1" element={<RequireAuth> <Dashboard1 /> </RequireAuth>} />
      </Routes>
    </Router>
  );
}

export default App;