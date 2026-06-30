import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaCheck, FaStore, FaEnvelope, FaClock, FaLock, FaSignOutAlt, FaListUl, FaTimes } from 'react-icons/fa';

// Styled Components (Unchanged or slightly extended)
const DashboardWrapper = styled.div` padding: 40px; background: #f8f9fa; min-height: 100vh; font-family: sans-serif; `;
const Header = styled.div` display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); `;
const Table = styled.table` width: 100%; background: #fff; border-collapse: collapse; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.05); margin-bottom: 40px; `;
const Th = styled.th` background: #800020; color: white; padding: 15px; text-align: left; `;
const Td = styled.td` padding: 15px; border-bottom: 1px solid #eee; `;
const ApproveBtn = styled.button` background: #28a745; color: white; border: none; padding: 8px 15px; border-radius: 6px; cursor: pointer; display: flex; align-items: center; gap: 5px; font-weight: bold; &:hover { background: #218838; } `;
const RejectBtn = styled.button` background: #dc3545; color: white; border: none; padding: 8px 15px; border-radius: 6px; cursor: pointer; display: flex; align-items: center; gap: 5px; font-weight: bold; &:hover { background: #c82333; } `;
const LogoutBtn = styled.button` background: #333; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; display: flex; align-items: center; gap: 8px; `;

const AdminDashboard = () => {
    const [pendingVendors, setPendingVendors] = useState([]);
    const [pendingListings, setPendingListings] = useState([]); // Kottaga add chesina state
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (!storedUser || storedUser.role !== 'admin') {
            alert("Unauthorized Access Attempt Detected.");
            navigate('/');
            return;
        }
        fetchAllPendingData();
    }, [navigate]);

    const fetchAllPendingData = async () => {
        setLoading(true);
        try {
            // Vendors mariyu Listings renditini fetch chestunnamu
            const [vendorRes, listingRes] = await Promise.all([
                axios.get('https://event-dashboard-kyms.onrender.com/api/admin/pending-vendors'),
                axios.get('https://event-dashboard-kyms.onrender.com/api/admin/pending-listings')
            ]);
            setPendingVendors(vendorRes.data);
            setPendingListings(listingRes.data);
            setLoading(false);
        } catch (err) {
            console.error("Fetch Error:", err);
            setLoading(false);
        }
    };

    // --- Vendor Approval ---
    const handleApproveVendor = async (vendorId) => {
        if (window.confirm("Approve this Vendor Studio?")) {
            try {
                await axios.put(`https://event-dashboard-kyms.onrender.com/api/admin/approve-vendor/${vendorId}`);
                alert("Vendor Approved!");
                setPendingVendors(pendingVendors.filter(v => v._id !== vendorId));
            } catch (err) { alert("Operation Failed!"); }
        }
    };

    // --- Listing Approval/Rejection ---
    const handleListingAction = async (listingId, status) => {
        const action = status ? "Approve" : "Reject";
        if (window.confirm(`${action} this listing?`)) {
            try {
                await axios.put(`https://event-dashboard-kyms.onrender.com/api/admin/approve-listing/${listingId}`, { status });
                alert(`Listing ${action}d!`);
                setPendingListings(pendingListings.filter(l => l._id !== listingId));
            } catch (err) { alert("Update Failed!"); }
        }
    };

    const handleLogout = () => { localStorage.removeItem('user'); navigate('/'); };

    if (loading) return <div style={{textAlign: 'center', marginTop: '100px'}}><h2>System Verification...</h2></div>;

    return (
        <DashboardWrapper>
            <Header>
                <h1 style={{color: '#800020', margin: 0}}><FaLock /> Control Dashboard</h1>
                <LogoutBtn onClick={handleLogout}><FaSignOutAlt /> Sign Out</LogoutBtn>
            </Header>

            {/* Statistics Section */}
            <div style={{display: 'flex', gap: '20px', marginBottom: '30px'}}>
                <div style={{background: 'white', padding: '20px', borderRadius: '10px', flex: 1}}>
                    <FaClock color="#800020" />
                    <p style={{margin: '5px 0', color: '#666'}}>Pending Vendors</p>
                    <h2 style={{margin: 0}}>{pendingVendors.length}</h2>
                </div>
                <div style={{background: 'white', padding: '20px', borderRadius: '10px', flex: 1}}>
                    <FaListUl color="#800020" />
                    <p style={{margin: '5px 0', color: '#666'}}>Pending Listings</p>
                    <h2 style={{margin: 0}}>{pendingListings.length}</h2>
                </div>
            </div>

            {/* 1. VENDOR REGISTRATION REQUESTS */}
            <h3 style={{marginBottom: '15px'}}>1. Vendor Registration Requests</h3>
            {pendingVendors.length === 0 ? (
                <div style={{background:'#fff', padding:'20px', borderRadius:'10px', textAlign:'center', marginBottom: '30px'}}>
                    <p>No pending vendor registrations.</p>
                </div>
            ) : (
                <Table>
                    <thead><tr><Th>Business Name</Th><Th>Contact Email</Th><Th>Date Applied</Th><Th>Action</Th></tr></thead>
                    <tbody>
                        {pendingVendors.map((vendor) => (
                            <tr key={vendor._id}>
                                <Td><strong>{vendor.fullName}</strong></Td>
                                <Td><FaEnvelope color="#800020" /> {vendor.email}</Td>
                                <Td>{new Date(vendor.createdAt).toLocaleDateString()}</Td>
                                <Td><ApproveBtn onClick={() => handleApproveVendor(vendor._id)}><FaCheck /> Approve Vendor</ApproveBtn></Td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}

            {/* 2. VENDOR SERVICE/PRODUCT LISTINGS [cite: 2026-01-29] */}
            <h3 style={{marginBottom: '15px'}}>2. New Service/Product Listings (Aggregator Model)</h3>
            {pendingListings.length === 0 ? (
                <div style={{background:'#fff', padding:'20px', borderRadius:'10px', textAlign:'center'}}>
                    <p>No new services or products waiting for approval.</p>
                </div>
            ) : (
                <Table>
                    <thead><tr><Th>Item Title</Th><Th>Category</Th><Th>Vendor</Th><Th>Price</Th><Th>Action</Th></tr></thead>
                    <tbody>
                        {pendingListings.map((item) => (
                            <tr key={item._id}>
                                <Td><strong>{item.title}</strong></Td>
                                <Td>{item.category}</Td>
                                <Td>{item.vendorId?.fullName || 'N/A'}</Td>
                                <Td>₹{item.price}</Td>
                                <Td style={{display: 'flex', gap: '10px'}}>
                                    <ApproveBtn onClick={() => handleListingAction(item._id, true)}><FaCheck /> Approve</ApproveBtn>
                                    <RejectBtn onClick={() => handleListingAction(item._id, false)}><FaTimes /> Reject</RejectBtn>
                                </Td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </DashboardWrapper>
    );
};

export default AdminDashboard;