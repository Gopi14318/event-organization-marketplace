import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import AdminDashboard from './components/AdminDashboard';
import VendorDashboard from './components/VendorDashboard';
import UserDashboard from './components/UserDashboard';
import JobPortal from './components/JobPortal';
import ProtectedRoute from './components/ProtectedRoute'; // Custom component for security

const App = () => {
  const [user, setUser] = useState(null);

  // Initial check for logged-in user and their role
  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, []);

  // Handle Logout Logic
  const handleLogout = () => {
    localStorage.removeItem('user'); // Clearing user session
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />

        {/* Home Redirect Logic based on role */}
        <Route 
          path="/" 
          element={
            !user ? <Navigate to="/login" /> : 
            user.role === 'admin' ? <Navigate to="/admin" /> :
            user.role === 'vendor' ? <Navigate to="/vendor" /> :
            user.role === 'jobseeker' ? <Navigate to="/jobs" /> :
            <Navigate to="/customer" />
          } 
        />

        {/* Role-Based Protected Routes */}
        <Route 
          path="/admin/*" 
          element={
            <ProtectedRoute user={user} role="admin">
              <AdminDashboard onLogout={handleLogout} />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/vendor/*" 
          element={
            <ProtectedRoute user={user} role="vendor">
              <VendorDashboard onLogout={handleLogout} />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/customer/*" 
          element={
            <ProtectedRoute user={user} role="customer">
              <UserDashboard onLogout={handleLogout} />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/jobs/*" 
          element={
            <ProtectedRoute user={user} role="jobseeker">
              <JobPortal onLogout={handleLogout} />
            </ProtectedRoute>
          } 
        />

        {/* Fallback for unauthorized access */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

export default App;