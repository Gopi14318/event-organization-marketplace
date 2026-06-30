import React, { useState } from 'react';
import axios from 'axios'; // Axios import chesam
import './AuthStyles.css';

const VolunteerAuth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [otpSent, setOtpSent] = useState(false); // OTP pampara ledha check cheyadaniki
    const [userOtp, setUserOtp] = useState(''); // User enter chese OTP kosam
    const [formData, setFormData] = useState({
        fullName: '', email: '', phone: '', password: '', skills: 'General Helper', identityProof: ''
    });

    const API_URL = "http://localhost:5000/api/auth";

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // OTP Pampisthunna function
    const handleGetOTP = async () => {
        if (!formData.email) {
            alert("Please enter your email first!");
            return;
        }
        try {
            const res = await axios.post(`${API_URL}/send-otp`, { email: formData.email });
            alert(res.data.message);
            setOtpSent(true);
        } catch (err) {
            alert("Error sending OTP. Make sure backend is running!");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (isLogin) {
            // Login Logic
            try {
                const res = await axios.post(`${API_URL}/login`, { 
                    email: formData.email, 
                    password: formData.password 
                });
                alert("Login Successful!");
                console.log(res.data);
            } catch (err) {
                alert("Invalid Credentials!");
            }
        } else {
            // Register Logic (OTP verify chesi register chesthundhi)
            try {
                const res = await axios.post(`${API_URL}/verify-otp`, { 
                    ...formData, 
                    otp: userOtp, 
                    role: 'volunteer' 
                });
                alert("Registration Successful! Now you can Login.");
                setIsLogin(true);
            } catch (err) {
                alert("Invalid OTP or Registration Failed!");
            }
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="toggle-container">
                    <button className={isLogin ? "toggle-btn active" : "toggle-btn"} onClick={() => setIsLogin(true)}>Login</button>
                    <button className={!isLogin ? "toggle-btn active" : "toggle-btn"} onClick={() => setIsLogin(false)}>Register</button>
                </div>
                <h2>{isLogin ? "Volunteer Login" : "Volunteer Registration"}</h2>
                
                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <>
                            <input type="text" name="fullName" placeholder="Full Name" onChange={handleChange} required />
                            <input type="tel" name="phone" placeholder="Phone Number" onChange={handleChange} required />
                        </>
                    )}
                    
                    <div style={{ display: 'flex', gap: '5px' }}>
                        <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />
                        {!isLogin && !otpSent && (
                            <button type="button" onClick={handleGetOTP} className="otp-btn">Get OTP</button>
                        )}
                    </div>

                    {otpSent && !isLogin && (
                        <input 
                            type="text" 
                            placeholder="Enter 6-digit OTP" 
                            value={userOtp} 
                            onChange={(e) => setUserOtp(e.target.value)} 
                            required 
                        />
                    )}

                    <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
                    
                    {!isLogin && (
                        <>
                            <select name="skills" onChange={handleChange} className="skill-select">
                                <option value="General Helper">General Helper</option>
                                <option value="Catering Staff">Catering Staff</option>
                                <option value="Decoration Assistant">Decoration Assistant</option>
                            </select>
                            <input type="text" name="identityProof" placeholder="Aadhaar Number" onChange={handleChange} required />
                        </>
                    )}
                    
                    <button type="submit" className="auth-btn">
                        {isLogin ? "Login" : "Verify & Register"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default VolunteerAuth;