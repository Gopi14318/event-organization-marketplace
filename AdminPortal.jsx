import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminPortal.css';

const CORRECT_EMAIL = "ramyashettyd11@gmail.com"; 
const CORRECT_PASSWORD = "event11"; 

const AdminPortal = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (event) => {
        event.preventDefault(); 
        setError(''); 

        if (email === CORRECT_EMAIL && password === CORRECT_PASSWORD) {
            // Store admin session locally
            localStorage.setItem('user', JSON.stringify({ email: CORRECT_EMAIL, role: 'admin' }));
            
            alert("Login Successful! Redirecting to Admin Dashboard.");
            
            // Redirect to the secret dashboard path defined in App.jsx
            navigate('/admin-control-dashboard-secure'); 
        } else {
            setError("Invalid Email or Password. Access Denied.");
        }
    };

    return (
        <div className="admin-portal-page">
            <div className="portal-container">
                <div id="login-form">
                    <h2>Admin Login 🔐</h2>
                    <p style={{ fontSize: '14px', color: '#555' }}>(System Administrator Access Only)</p>
                    
                    <form onSubmit={handleLogin} id="admin-login-form">
                        <div className="form-group">
                            <label htmlFor="admin-email">Email</label>
                            <input 
                                type="email" 
                                id="admin-email" 
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="admin-password">Password</label>
                            <input 
                                type="password" 
                                id="admin-password" 
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        
                        <button type="submit">Log In</button>
                        {error && <div className="error">{error}</div>}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminPortal;