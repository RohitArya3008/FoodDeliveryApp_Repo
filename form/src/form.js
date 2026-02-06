import React, { useState } from 'react';

const LoginForm = () => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name === '' || password === '') {
      setError('Both fields must be filled out');
      return;
    }

    setError('');
    alert('Form submitted successfully!');
  };

  return (
    <div style={styles.container}>
      <div style={styles.form}>
        <form onSubmit={handleSubmit}>
          <label style={styles.label} htmlFor="name">User Name</label>
          <br />
          <input
            type="text"
            id="name"
            name="name"
            placeholder="User Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />
          <br />
          <label style={styles.label} htmlFor="password">Password</label>
          <br />
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
          <br />
          {error && <div style={styles.error}>{error}</div>}
          <input
            className="button"
            type="submit"
            value="Login"
            style={styles.button}
          />
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundImage: 'white-orange-and-red-gradient-background-free-photo.jpg',
    backgroundSize: 'cover',
  },
  form: {
    backgroundColor: 'rgba(237, 227, 34, 0.8)',
    padding: '30px',
    borderRadius: '20px',
    width: '300px',
    textAlign: 'center',
    border: 'solid 2px rgba(0, 0, 0, 0.1)',
  },
  label: {
    fontSize: '1.2rem',
    marginBottom: '10px',
  },
  input: {
    width: '80%',
    padding: '10px',
    margin: '10px 0',
    border: '2px solid #ccc',
    borderRadius: '5px',
    fontSize: '1rem',
  },
  button: {
    width: '50%',
    padding: '10px',
    borderRadius: '5px',
    backgroundColor: '#ff6701',
    color: 'white',
    fontSize: '1.1rem',
    cursor: 'pointer',
    border: 'none',
    transition: 'background-color 0.3s',
    marginBlock: '20px 10px',
  },
  error: {
    color: 'red',
    fontSize: '1rem',
    marginBottom: '10px',
  },
};

export default LoginForm;
