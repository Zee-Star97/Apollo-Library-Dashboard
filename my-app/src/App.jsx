import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // The structure for navigation
import Login from './Login'; // Import the login page
import Dashboard1 from './pages/dashboard1'; //Import the user dashboard page

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard1" element={<Dashboard1 />} />
      </Routes>
    </Router>
  );
}

export default App;