import React, { useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Navigation kosam

// --- Styled Components ---
const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f5f5;
  padding: 20px;
  font-family: 'Arial', sans-serif;
`;

const AuthBox = styled.div`
  width: 100%;
  max-width: 400px;
`;

const AuthCard = styled.div`
  background: #ffffff;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormTitle = styled.h2`
  color: #800020;
  text-align: center;
  margin: 0;
  font-size: 24px;
`;

const InputField = styled.input`
  width: 100%;
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 16px;
  box-sizing: border-box;
  display: block;
`;

const ActionButton = styled.button`
  width: 100%;
  padding: 14px;
  background-color: #800020;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 10px;
  &:hover { background-color: #600015; }
`;

const SwitchText = styled.p`
  text-align: center;
  font-size: 14px;
  margin-top: 15px;
  color: #666;
  span { color: #007bff; cursor: pointer; text-decoration: underline; font-weight: bold; margin-left: 5px; }
`;

// --- Main Component ---
const UserPortal = () => {
    const [view, setView] = useState('login'); 
    const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
    const [otp, setOtp] = useState('');
    const navigate = useNavigate(); // Initialize navigate

    const handleAction = async (e) => {
        e.preventDefault();
        try {
            if(view === 'login') {
                const res = await axios.post('https://event-dashboard-kyms.onrender.com/api/auth/login', { 
                    email: formData.email, 
                    password: formData.password 
                });

                if(res.data.success) {
                    alert("User Login Successful!");
                    // 1. User details ni localStorage lo save chestunnam
                    localStorage.setItem('user', JSON.stringify(res.data.user));
                    // 2. Dashboard ki redirect chestunnam
                    navigate('/user-dashboard'); 
                }
            } else if(view === 'register') {
                await axios.post('https://event-dashboard-kyms.onrender.com/api/auth/send-otp', { email: formData.email });
                alert("OTP Sent to " + formData.email);
                setView('verify');
            } else {
                const res = await axios.post('https://event-dashboard-kyms.onrender.com/api/auth/verify-otp', { ...formData, otp });
                if(res.data.success) { 
                    alert("Registration Success! Please Login."); 
                    setView('login'); 
                }
            }
        } catch (err) { 
            alert("Error: " + (err.response?.data?.message || "Connection Failed")); 
        }
    };

    return (
        <PageWrapper>
            <AuthBox>
                <AuthCard>
                    <FormTitle>
                        {view === 'login' ? 'User Login' : view === 'register' ? 'Create Account' : 'Verify OTP'}
                    </FormTitle>
                    
                    <form onSubmit={handleAction} style={{display:'flex', flexDirection:'column', gap:'5px'}}>
                        {view === 'register' && (
                            <InputField type="text" placeholder="Full Name" required 
                            onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
                        )}
                        
                        {(view === 'login' || view === 'register') && (
                            <>
                                <InputField type="email" placeholder="Email Address" required 
                                onChange={(e) => setFormData({...formData, email: e.target.value})} />
                                <InputField type="password" placeholder="Password" required 
                                onChange={(e) => setFormData({...formData, password: e.target.value})} />
                            </>
                        )}

                        {view === 'verify' && (
                            <InputField type="text" placeholder="Enter 6-digit OTP" required 
                            onChange={(e) => setOtp(e.target.value)} />
                        )}

                        <ActionButton type="submit">
                            {view === 'login' ? 'Login' : view === 'register' ? 'Get OTP' : 'Verify & Register'}
                        </ActionButton>
                    </form>

                    <SwitchText>
                        {view === 'login' ? "New user?" : "Already have an account?"}
                        <span onClick={() => setView(view === 'login' ? 'register' : 'login')}>
                            {view === 'login' ? 'Sign Up' : 'Login'}
                        </span>
                    </SwitchText>
                </AuthCard>
            </AuthBox>
        </PageWrapper>
    );
};

export default UserPortal;