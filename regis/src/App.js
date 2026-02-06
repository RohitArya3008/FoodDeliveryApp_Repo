import React, { useState } from 'react';
import './RegistrationPage.css'; // Create this CSS file
import backgroundImage from './white-orange-and-red-gradient-background-free-photo.jpg'; // Import your background image

function RegistrationPage() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name || !password || !phone || !gender) {
      setError('All fields must be filled out!');
      return;
    }
    setError('');
    alert(
      `Registration successful!\nName: ${name}\nPassword: ${password}\nGender: ${gender}\nPhone: ${phone}`
    );
    // In a real application, you would send this data to your backend
  };

  return (
    <div
      className="registration-page"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="form">
        <form className="form2" onSubmit={handleSubmit}>
          <table>
            <tbody>
              <tr>
                <td className="name-field">
                  <label htmlFor="name">Name:</label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Enter your name"
                    className="input-field"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </td>
              </tr>
              <tr>
                <td className="password-field">
                  <label htmlFor="password">Password:</label>
                  <input
                    type="password"
                    id="password"
                    placeholder="Enter your password"
                    className="input-field"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </td>
              </tr>
              <tr>
                <td className="gender-field">
                  <label>Gender:</label>
                  <label htmlFor="male">Male</label>
                  <input
                    type="radio"
                    id="male"
                    name="gender"
                    value="male"
                    checked={gender === 'male'}
                    onChange={(e) => setGender(e.target.value)}
                  />
                  <label htmlFor="female">Female</label>
                  <input
                    type="radio"
                    id="female"
                    name="gender"
                    value="female"
                    checked={gender === 'female'}
                    onChange={(e) => setGender(e.target.value)}
                  />
                </td>
              </tr>
              <tr>
                <td className="phone-field">
                  <label htmlFor="phone">Phone Number:</label>
                  <input
                    type="number"
                    id="phone"
                    placeholder="Enter phone number"
                    className="input-field"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </td>
              </tr>
              <tr>
                <td>
                  <button className="submit-button" type="submit">
                    Submit
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
      </div>
    </div>
  );
}

export default RegistrationPage;