      import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import AddListing from '../../components/AddListing';

const PortalWrapper = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: #f8f9fa;
  display: flex;
  flex-direction: column;
`;

const DashboardHeader = styled.div`
  background: white;
  padding: 20px 60px; /* Wide alignment */
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
`;

const VendorPortal = () => {
    const [view, setView] = useState('login');
    const [vendorData, setVendorData] = useState(null);
    const [registrationDetails, setRegistrationDetails] = useState({ fullName: '', email: '', password: '', role: 'vendor' });
    const [enteredOTP, setEnteredOTP] = useState('');
    const [loginData, setLoginData] = useState({ email: '', password: '' });

    // Login logic with Storage Trigger [cite: 2026-01-31]
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', loginData);
            if (res.data.success) {
                localStorage.setItem('user', JSON.stringify(res.data.user)); // Key for Navbar sync
                localStorage.setItem('token', res.data.token);
                setVendorData(res.data.user);
                setView('dashboard');
                window.dispatchEvent(new Event('storage')); // Manual trigger for same-tab Navbar sync
            }
        } catch (err) { alert(err.response?.data?.error || "Login Failed"); }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/send-otp', { email: registrationDetails.email });
            setView('register2');
        } catch (err) { alert("Error sending OTP"); }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/verify-otp', { ...registrationDetails, otp: enteredOTP });
            if (res.data.success) { setView('login'); alert("Registration Successful!"); }
        } catch (err) { alert("Verification Failed"); }
    };

    if (view === 'dashboard') {
        return (
            <PortalWrapper>
                <DashboardHeader>
                    <div>
                        <h2 style={{ color: '#800020', margin: 0 }}>Vendor Business Control</h2>
                        <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>Managing: <b>{vendorData?.fullName}</b></p>
                    </div>
                    <button onClick={() => { localStorage.clear(); window.location.reload(); }} style={{ padding: '10px 20px', background: '#d9534f', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Logout</button>
                </DashboardHeader>
                <div style={{ padding: '40px 60px' }}>
                    {/* AddListing ippudu laptop entire space ni use chestundi */}
                    <AddListing vendorId={vendorData?._id} />
                </div>
            </PortalWrapper>
        );
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f8f9fa' }}>
            <div style={{ background: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)', width: '450px' }}>
                {view === 'login' && (
                    <>
                        <h2 style={{ color: '#800020', textAlign: 'center', marginBottom: '25px' }}>Vendor Login</h2>
                        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <input type="email" placeholder="Studio Email" style={{ padding: '14px', borderRadius: '8px', border: '1px solid #ddd' }} onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} required />
                            <input type="password" placeholder="Password" style={{ padding: '14px', borderRadius: '8px', border: '1px solid #ddd' }} onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} required />
                            <button type="submit" style={{ padding: '14px', background: '#800020', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Access Dashboard</button>
                        </form>
                        <p style={{ textAlign: 'center', marginTop: '20px' }}>New Studio? <span onClick={() => setView('register1')} style={{ color: '#800020', cursor: 'pointer', fontWeight: 'bold' }}>Register Now</span></p>
                    </>
                )}
                {view === 'register1' && (
                    <>
                        <h2 style={{ color: '#800020', textAlign: 'center' }}>Studio Registration</h2>
                        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <input type="text" placeholder="Studio Name" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} onChange={(e) => setRegistrationDetails({ ...registrationDetails, fullName: e.target.value })} required />
                            <input type="email" placeholder="Business Email" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} onChange={(e) => setRegistrationDetails({ ...registrationDetails, email: e.target.value })} required />
                            <input type="password" placeholder="Create Password" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} onChange={(e) => setRegistrationDetails({ ...registrationDetails, password: e.target.value })} required />
                            <button type="submit" style={{ padding: '12px', background: '#800020', color: 'white', border: 'none', borderRadius: '8px' }}>Get OTP</button>
                        </form>
                    </>
                )}
                {view === 'register2' && (
                    <form onSubmit={handleVerify} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <h2 style={{ textAlign: 'center' }}>Verify OTP</h2>
                        <input type="text" placeholder="Enter OTP" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} onChange={(e) => setEnteredOTP(e.target.value)} required />
                        <button type="submit" style={{ padding: '12px', background: '#800020', color: 'white', border: 'none', borderRadius: '8px' }}>Complete Registration</button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default VendorPortal;