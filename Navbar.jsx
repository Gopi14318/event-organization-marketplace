import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 60px;
  background: white;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const ProfileIcon = styled.div`
  width: 42px;
  height: 42px;
  background: #800020;
  color: white;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
  cursor: pointer;
  text-transform: uppercase;
  border: 2px solid #fdf2f4;
`;

const Navbar = ({ user, setUser }) => {
    const navigate = useNavigate();

    const logout = () => {
        // [REQUIREMENT]: Global logout logic
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setUser(null);
        navigate('/');
    };

    return (
        <Nav>
            <Link to="/" style={{ textDecoration: 'none' }}>
                <h1 style={{ color: '#800020', margin: 0, fontSize: '24px' }}>Blissful Moments</h1>
            </Link>

            <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                <Link to="/" style={{ textDecoration: 'none', color: '#333', fontWeight: '500' }}>Home</Link>
                
                {user ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        {/* Profile icon role-based dashboard ki redirect avvadaniki use cheyochu */}
                        <ProfileIcon 
                            title={user.fullName} 
                            onClick={() => navigate(user.role === 'vendor' ? '/vendor' : '/user-dashboard')}
                        >
                            {user.fullName ? user.fullName.charAt(0) : 'U'}
                        </ProfileIcon>
                        <button 
                            onClick={logout} 
                            style={{ border: 'none', color: '#d9534f', cursor: 'pointer', fontWeight: 'bold', background: 'none' }}
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <Link to="/auth-choice" style={{ textDecoration: 'none' }}>
                        <button style={{ background: '#800020', color: 'white', padding: '10px 22px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>
                            Login / Signup
                        </button>
                    </Link>
                )}
            </div>
        </Nav>
    );
};

export default Navbar;