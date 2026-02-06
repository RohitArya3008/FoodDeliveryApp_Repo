import React, { useState } from 'react';

const RegistrationForm = () => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name === '' || password === '' || phone === '' || !gender) {
      setError('All fields must be filled out!');
      return;
    }

    setError('');
    alert('Form submitted successfully!');
  };

  return (
    <div style={styles.form}>
      <form onSubmit={handleSubmit}>
        <table style={styles.table}>
          <tbody>
            <tr>
              <td>
                <label style={styles.label} htmlFor="name">Name:</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={styles.input}
                />
              </td>
            </tr>
            <tr>
              <td>
                <label style={styles.label} htmlFor="password">Password:</label>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.input}
                />
              </td>
            </tr>
            <tr>
              <td>
                <label style={styles.label}>Gender:</label>
                <label htmlFor="male">Male</label>
                <input
                  type="radio"
                  id="male"
                  name="gender"
                  value="male"
                  checked={gender === 'male'}
                  onChange={(e) => setGender(e.target.value)}
                  style={styles.radio}
                />
                <label htmlFor="female">Female</label>
                <input
                  type="radio"
                  id="female"
                  name="gender"
                  value="female"
                  checked={gender === 'female'}
                  onChange={(e) => setGender(e.target.value)}
                  style={styles.radio}
                />
              </td>
            </tr>
            <tr>
              <td>
                <label style={styles.label} htmlFor="phone">Phone Number:</label>
                <input
                  type="number"
                  id="phone"
                  placeholder="Enter phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={styles.input}
                />
              </td>
            </tr>
            <tr>
              <td>
                {error && <div style={styles.error}>{error}</div>}
                <button style={styles.sub} type="submit">Submit</button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
    </div>
  );
};

const styles = {
  form: {
    fontWeight: 'bold',
    margin: 'auto',
    marginTop: '50px',
    padding: '30px',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: '20px',
    border: 'solid 2px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '400px',
  },
  table: {
    width: '100%',
    marginBottom: '20px',
  },
  label: {
    fontSize: '1.1rem',
    color: 'rgb(105, 22, 9)',
  },
  input: {
    width: '93%',
    padding: '10px',
    marginTop: '5px',
    border: '2px solid #ccc',
    borderRadius: '5px',
    fontSize: '1rem',
  },
  radio: {
    margin: '0 5px',
  },
  sub: {
    width: '100%',
    padding: '10px',
    borderRadius: '5px',
    backgroundColor: '#ff6701',
    color: 'white',
    fontSize: '1.1rem',
    cursor: 'pointer',
    border: 'none',
    transition: 'background-color 0.3s',
  },
  error: {
    color: 'red',
    fontSize: '1rem',
    marginBottom: '10px',
  },
};

export default RegistrationForm;
