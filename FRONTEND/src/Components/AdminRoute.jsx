import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const AdminRoute = () => {
  const token = localStorage.getItem('token');
  const rawUser = localStorage.getItem('user');
  const user = rawUser && rawUser !== 'undefined' ? JSON.parse(rawUser) : null;

  const isAdmin = user?.role === 'admin';

  // If no token or not admin → redirect to login
  if (!token || !isAdmin) {
    return <Navigate to="/login" replace />;
  }

  // Else render admin routes
  return <Outlet />;
};

export default AdminRoute;
