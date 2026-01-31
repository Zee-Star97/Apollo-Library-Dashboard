import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // For redirection
import { loginRequest, getProfile, registerRequest } from './util/api'; // Import the login API helper
import './Login.css'; // Importing the styling for the page
import bg from './assets/images/librarybg.jpg'; // Importing the background image for login screen

const Login = () => {
  // State handlers for functions used throughout Login procedure
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState('');

  const [username, setUsername] = useState('');
  const [role, setRole] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Error handlers
  const toggleView = () => {
    setError('');
    setIsRegistering(!isRegistering);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const loginResponse = await loginRequest(email, password);

      if (loginResponse.ok) {
        localStorage.setItem('access_token', loginResponse.data.token);
        const profileResponse = await getProfile();

        if (profileResponse.ok) {
          const { role } = profileResponse.data;
          if (role === 'user') {
            navigate('/dashboard1');
          } else if (role === 'librarian') {
            navigate('/dashboard2');
          } else {
            setError('Error with role');
            localStorage.removeItem('access_token');
          }
        } else {
          setError('Failed to retrieve user profile.');
        }
      } else {
        setError(loginResponse.data.message || 'Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('An unexpected error occurred. Please try again.');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!email || !password || !username) {
        setError("Username, Email, and Password are required.");
        return;
    }

    try {
        // Calls the new api function
        const response = await registerRequest(username, email, password, role);

        if (response.ok) {
            // Passes success message and redirects to login
            alert("Registration successful! Please log in.");
            setIsRegistering(false);

            // Clears input fields
            setUsername('');
            setRole('');
        } 
        else {
            // Passes error message
            setError(response.data.message || "Registration failed"); 
        }
    } catch (err) {
        console.error('Registration error:', err);
        setError('An unexpected error occurred during registration.');
    }
  };

  return (
    <div className="login-page">
      <div className="login-left" style={{ backgroundImage: `url(${bg})` }} />
      <div className="login-right">
        <div className="login-container">
          
          {/* Heading that changes based on state */}
          <h2 className='login-heading'>{isRegistering ? 'Register' : 'Login'}</h2>
          
          {error && <p className="error-message" style={{ color: 'red' }}>{error}</p>}

          {/* Showing either login or register details depending on state */}
          {!isRegistering ? (
            <>
              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <label>Email:</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Password:</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit">Log In</button>
              </form>
              
              {/* Button to go to Register */}
              <button className="btn-secondary" onClick={toggleView}>
                Register
              </button>
            </>
          ):
           (
            <form onSubmit={handleRegister}>
              {/* Input fields for Register page*/}

              <div className="form-group">
                <label>Username (Required):</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email (Required):</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Password (Required):</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Role (Optional):</label>
                <input
                  type="text"
                  placeholder="user / librarian"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </div>

              {/* Back button and Confirm button */}
              <div className="button-group">
                <button type="button" className="btn-back" onClick={toggleView}>
                  Back
                </button>
                <button type="submit">
                  Confirm
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;