import React from 'react';
import AddListing from '../../components/AddListing';

const VendorDashboard = ({ user }) => {
    // RBAC: Login status check
    if (!user) return <div style={{textAlign:'center', marginTop:'50px'}}><h2>Loading user profile...</h2></div>;

    return (
        <div className="vendor-dashboard-container" style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            {/* CLEANUP: Removed redundant logout button that was causing 2 logouts on screen.
               Logout functionality is now exclusively handled by the Global Navbar.
            */}
            <header style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '20px' }}>
                <h2 style={{ color: '#800020', margin: 0 }}>Welcome, {user.fullName} 👋</h2>
                <p style={{ color: '#666', margin: 0 }}>Manage your professional services and ceremonial products in one place.</p>
            </header>
            
            <hr style={{ border: '0', borderTop: '1px solid #eee' }} />
            
            {/* Integration of Grouping-based Listing Phase */}
            <div className="form-section" style={{ marginTop: '30px' }}>
                <AddListing vendorId={user._id} />
            </div>
            
            <footer style={{ marginTop: '40px', fontSize: '0.8rem', color: '#888', textAlign: 'center' }}>
                *All listings are subject to Admin verification before going live.
            </footer>
        </div>
    );
};

export default VendorDashboard;