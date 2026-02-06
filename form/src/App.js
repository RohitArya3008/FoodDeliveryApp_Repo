import React, { useState } from 'react';
import './LoginForm.css'; // Create this CSS file

function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (username.trim() === '' || password.trim() === '') {
      setError('Both fields must be filled out.');
      return;
    }
    setError('');
    alert(`Logging in with username: ${username} and password: ${password}`);
    // In a real application, you would send this data to your authentication backend
  };

  return (
    <div className="f">
      <h2>Login to Your Account</h2>
      <form name="form" onSubmit={handleSubmit}>
        <div className="input-container">
          <input
            type="text"
            id="name"
            placeholder=" "
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <label className="fname" htmlFor="name">
            User Name
          </label>
        </div>

        <div className="input-container">
          <input
            type="password"
            id="sname"
            placeholder=" "
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <label className="lname" htmlFor="sname">
            Password
          </label>
        </div>

        {error && <p className="error-message">{error}</p>}

        <button className="b" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginForm;