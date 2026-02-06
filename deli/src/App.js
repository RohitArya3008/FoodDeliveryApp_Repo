import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import one from './one.jpg';
import two from './two.jpg';
import three from './three.jpg';
import four from './four.jpg';
import OrderPage from './OrderPage';

function Register() {
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [gender, setGender] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const navigate = useNavigate();

    const handleRegister = () => {
        if (!name || !password || !gender || !phoneNumber) {
            alert('Please fill in all the registration fields.');
            return;
        }
        if (!/^\d{10}$/.test(phoneNumber)) {
            alert('Please enter a valid 10-digit phone number.');
            return;
        }
        console.log('Registering with:', { name, password, gender, phoneNumber });
        alert(`Successfully registered with name: ${name}`);
        navigate('/login');
    };

    return (
        <div className="register-container">
            <div className="register-form">
                <h2>Registration Page</h2>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                /><br /><br />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                /><br /><br />
                <div>
                    <label>Gender:</label><br />
                    <input
                        type="radio"
                        name="gender"
                        value="male"
                        checked={gender === 'male'}
                        onChange={(e) => setGender(e.target.value)}
                    /> Male
                    <input
                        type="radio"
                        name="gender"
                        value="female"
                        checked={gender === 'female'}
                        onChange={(e) => setGender(e.target.value)}
                    /> Female
                    <input
                        type="radio"
                        name="gender"
                        value="other"
                        checked={gender === 'other'}
                        onChange={(e) => setGender(e.target.value)}
                    /> Other
                </div><br />
                <input
                    type="tel"
                    placeholder="Phone Number (10 digits)"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                /><br /><br />
                <button type="submit" onClick={handleRegister}>Submit</button>
            </div>
        </div>
    );
}

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = () => {
        if (!username || !password) {
            alert('Please fill in both username and password fields.');
            return;
        }
        console.log('Logging in with:', { username, password });
        alert(`Logging in with username: ${username}`);
    };

    return (
        <div className="login-container">
            <div className="login-form">
                <h2>Login Page</h2>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                /><br /><br />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                /><br /><br />
                <button onClick={handleLogin}>Login</button>
                <p style={{ marginTop: '10px' }}>
    Don't have an account? <span onClick={() => navigate('/register')} style={{ color: 'blue', cursor: 'pointer' }}>Register here</span>
                </p>
            </div>
        </div>
    );
}

function Home() {
    const navigate = useNavigate();

    const handleStartOrdering = () => {
        navigate('/order');
    };

    return (
        <div>
            <div id="header">
                <span className="logo-icon">🍕</span> Only Eats
            </div>

            <div className="Buttons">
                <button className="B">HOME</button>
                <button className="B" onClick={() => navigate('/login')}>Login</button>
                <button className="B" onClick={() => navigate('/register')}>Register</button>
                <button className="B">Contact Us</button>
                <button className="B">About</button>
            </div>

            <div id="first">
                <div>
                    <h1>Your Own Family Restaurant!</h1>
                    <p id="caption">Fresh, Hygienic, and Contactless - Healthy Food at Your Doorstep.</p>
                    <div id="bt" onClick={handleStartOrdering}>START ORDERING</div>
                </div>
            </div>

            <h2 style={{ textAlign: 'center', margin: '30px 0', color: '#d9534f' }}>
                Top Categories to Order From
            </h2>
            <div id="second">
                <div>
                    <img src={one} alt="Paneer Frankie" />
                    <p>Paneer Frankie</p>
                </div>
                <div>
                    <img src={two} alt="Spring Roll" />
                    <p>Spring Roll</p>
                </div>
                <div>
                    <img src={three} alt="White Sauce Pasta" />
                    <p>White Sauce Pasta</p>
                </div>
                <div>
                    <img src={four} alt="Masala Dosa" />
                    <p>Masala Dosa</p>
                </div>
            </div>
        </div>
    );
}

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/order" element={<OrderPage />} />
            </Routes>
        </Router>
    );
}

export default App;