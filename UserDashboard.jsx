import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { FaEdit, FaEnvelope, FaPhone, FaUserTie, FaCheckCircle, FaTimes } from 'react-icons/fa';

// --- Styled Components ---
const DashboardContainer = styled.div`
  background: #fdfafb;
  min-height: 100vh;
  padding: 40px 20px;
`;

const PortfolioWrapper = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  background: #fff;
  border-radius: 24px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.05);
  overflow: hidden;
`;

const CoverImage = styled.div`
  height: 200px;
  background: linear-gradient(45deg, #800020, #4a0012);
  display: flex;
  justify-content: flex-end;
  padding: 20px;
`;

const EditButton = styled.button`
  background: rgba(255,255,255,0.2);
  color: #fff;
  border: 1px solid #fff;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  height: fit-content;
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: bold;
  &:hover { background: #fff; color: #800020; }
`;

const ProfileContent = styled.div`
  padding: 0 50px 50px;
  text-align: center;
  margin-top: -80px;
`;

const ProfilePic = styled.div`
  width: 160px;
  height: 160px;
  background: #fff;
  border-radius: 50%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 70px;
  color: #800020;
  border: 6px solid #fff;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
`;

const ModalContent = styled.div`
  background: white;
  padding: 30px;
  border-radius: 20px;
  width: 400px;
  position: relative;
`;

const UserDashboard = () => {
    const [user, setUser] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ fullName: '', phone: '', bio: '' });

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            setFormData({ 
                fullName: parsedUser.fullName || '', 
                phone: parsedUser.phone || '', 
                bio: parsedUser.bio || '' 
            });
        }
    }, []);

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.put(`http://localhost:5000/api/auth/update/${user._id}`, formData);
            if (res.data.success) {
                alert("Profile Updated Successfully!");
                localStorage.setItem('user', JSON.stringify(res.data.user)); // Local storage update
                setUser(res.data.user);
                setShowModal(false);
            }
        } catch (err) {
            console.error(err);
            alert("Update Failed!");
        }
    };

    if (!user) return <div style={{textAlign: 'center', marginTop: '100px'}}>Loading...</div>;

    return (
        <DashboardContainer>
            <PortfolioWrapper>
                <CoverImage>
                    <EditButton onClick={() => setShowModal(true)}>
                       <FaEdit /> Edit Portfolio
                    </EditButton>
                </CoverImage>
                
                <ProfileContent>
                    <ProfilePic><FaUserTie /></ProfilePic>
                    <div style={{color: '#0ca678', fontWeight: 'bold', marginTop: '15px'}}><FaCheckCircle /> Verified Member</div>
                    <h1 style={{fontSize: '36px', color: '#333', margin: '10px 0'}}>{user.fullName}</h1>
                    <div style={{display: 'flex', justifyContent: 'center', gap: '25px', color: '#666'}}>
                        <span><FaEnvelope color="#800020" /> {user.email}</span>
                        {user.phone && <span><FaPhone color="#800020" /> {user.phone}</span>}
                    </div>
                    <div style={{background: '#fff5f7', padding: '25px', borderRadius: '16px', marginTop: '30px', textAlign: 'left', borderLeft: '5px solid #800020'}}>
                        <h4 style={{margin: '0 0 10px 0', color: '#800020'}}>About Me</h4>
                        <p style={{margin: 0, lineHeight: '1.6', color: '#444'}}>{user.bio || "No bio added yet."}</p>
                    </div>
                </ProfileContent>
            </PortfolioWrapper>

            {/* --- Edit Modal --- */}
            {showModal && (
                <ModalOverlay>
                    <ModalContent>
                        <FaTimes style={{position:'absolute', right:'20px', cursor:'pointer'}} onClick={() => setShowModal(false)} />
                        <h3>Update Profile</h3>
                        <form onSubmit={handleUpdate}>
                            <div style={{marginBottom: '15px'}}>
                                <label>Full Name</label>
                                <input style={{width:'100%', padding:'10px', marginTop:'5px'}} value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
                            </div>
                            <div style={{marginBottom: '15px'}}>
                                <label>Phone</label>
                                <input style={{width:'100%', padding:'10px', marginTop:'5px'}} value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                            </div>
                            <div style={{marginBottom: '15px'}}>
                                <label>Bio</label>
                                <textarea style={{width:'100%', padding:'10px', marginTop:'5px', height:'100px'}} value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})} />
                            </div>
                            <button type="submit" style={{width:'100%', padding:'12px', background:'#800020', color:'#fff', border:'none', borderRadius:'8px', cursor:'pointer'}}>Save Changes</button>
                        </form>
                    </ModalContent>
                </ModalOverlay>
            )}
        </DashboardContainer>
    );
};

export default UserDashboard;