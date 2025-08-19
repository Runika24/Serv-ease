// src/components/RequireAuth.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate, useLocation, Outlet } from 'react-router-dom';

export default function RequireAuth() {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated()) {
    // Save the attempted location for redirecting after login
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // Return Outlet for nested routes
  return <Outlet />;
}