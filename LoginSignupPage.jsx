// src/pages/Auth/LoginSignupPage.jsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const LoginSignupPage = () => {
    const [isLogin, setIsLogin] = useState(true); // Login view or Signup view
    const [role, setRole] = useState('customer'); // customer or vendor

    const handleLoginSubmit = (e) => {
        e.preventDefault();
        // Here, you would check credentials against the backend.
        // For now, we simulate a successful login and redirect to the customer portal.
        alert(`Logged in as ${role}! Redirecting to dashboard.`);
        // In a real app, you'd use navigate('/') or navigate('/customer/dashboard')
    };

    const handleSignupSubmit = (e) => {
        e.preventDefault();
        // Here, you would send registration data to the backend.
        alert(`Signed up as ${role}! Please log in.`);
        setIsLogin(true); // Switch to login after signup
    };

    return (
        <div className="auth-container">
            <h2 className="auth-title">{isLogin ? 'Login to Blissful Moments' : 'Create Account'}</h2>
            
            {/* Role Selection (Only for Signup) */}
            {!isLogin && (
                <div className="role-selection">
                    <label>
                        <input 
                            type="radio" 
                            name="role" 
                            value="customer" 
                            checked={role === 'customer'} 
                            onChange={() => setRole('customer')} 
                        /> 
                        I am planning an event (Customer)
                    </label>
                    <label>
                        <input 
                            type="radio" 
                            name="role" 
                            value="vendor" 
                            checked={role === 'vendor'} 
                            onChange={() => setRole('vendor')} 
                        /> 
                        I want to list my business (Vendor)
                    </label>
                </div>
            )}

            <form onSubmit={isLogin ? handleLoginSubmit : handleSignupSubmit} className="auth-form">
                <input type="email" placeholder="Email" required className="auth-input" />
                <input type="password" placeholder="Password" required className="auth-input" />
                
                {/* Additional fields for Signup */}
                {!isLogin && role === 'customer' && (
                    <input type="text" placeholder="Your Name" required className="auth-input" />
                )}
                {!isLogin && role === 'vendor' && (
                    <>
                        <input type="text" placeholder="Business Name" required className="auth-input" />
                        <input type="text" placeholder="Service Type (e.g., Photography)" required className="auth-input" />
                    </>
                )}

                <button type="submit" className="auth-button">
                    {isLogin ? 'Login' : `Sign Up as ${role.charAt(0).toUpperCase() + role.slice(1)}`}
                </button>
            </form>

            <p className="auth-footer">
                {isLogin ? (
                    <>
                        New user? <button onClick={() => setIsLogin(false)} className="toggle-btn">Sign Up</button>
                    </>
                ) : (
                    <>
                        Already have an account? <button onClick={() => setIsLogin(true)} className="toggle-btn">Login</button>
                    </>
                )}
            </p>
            
            <p className="auth-back-home"><Link to="/">Back to Home</Link></p>

        </div>
    );
};

export default LoginSignupPage;