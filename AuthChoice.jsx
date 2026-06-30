import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../Portals/AuthStyles.css';

const AuthChoice = () => {
    const navigate = useNavigate();

    return (
        <div className="auth-container">
            <div className="auth-card" style={{ maxWidth: '500px' }}>
                <h2 style={{ color: '#ff5722', marginBottom: '20px' }}>Select Portal</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <button className="auth-btn" onClick={() => navigate('/user')}>
                        User / Client Portal
                    </button>
                    <button className="auth-btn" style={{ background: '#333' }} onClick={() => navigate('/vendor')}>
                        Vendor / Business Portal
                    </button>
                    <button className="auth-btn" style={{ background: '#2e7d32' }} onClick={() => navigate('/volunteer-auth')}>
                        Job Portal (Staff & Volunteers)
                    </button>
                    {/* Admin Portal Button Removed for Security */}
                </div>
            </div>
        </div>
    );
};

export default AuthChoice;