import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // For redirection
import { loginRequest, getProfile } from './util/api'; // Import the login API helper
import './Login.css'; // Importing the styling for the page
import bg from './assets/images/librarybg.jpg'; // Importing the background image for login screen

const Login = () => {
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // Calling the backend API request
      const loginResponse = await loginRequest(email, password);

      // If successful, stores the token before redirecting
      if (loginResponse.ok) {
        localStorage.setItem('access_token', loginResponse.data.token);
        const profileResponse = await getProfile();
        
        if (profileResponse.ok) {
            const { role } = profileResponse.data;

            // 4. Role-based Redirection Logic
            if (role === 'user') {
                navigate('/dashboard1');
            } else if (role === 'librarian') {
                navigate('/dashboard2');
            } else {
                // An extra error case in the event of an erroneous role entry perhaps
                setError('Error with role, please contact administrator'); 
                localStorage.removeItem('access_token'); 
            }
        } else {
            setError('Failed to retrieve user profile.');
        }
      } 
      else {
        setError(loginResponse.data.message || 'Login failed');
      }
    } 
    
    // Handling unexpected failure
    catch (err) {
      console.error('Login error:', err);
      setError('An unexpected error occurred. Please try again.');
    }
  };

  return (
    <div className="login-page">
      <div className="login-left" style={{ backgroundImage: `url(${bg})` }} />
      <div className="login-right">
        <div className="login-container">
          <h2 className='login-heading'>Login</h2>
          {error && <p className="error-message" style={{color: 'red'}}>{error}</p>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Password:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button type="submit">Log In</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;