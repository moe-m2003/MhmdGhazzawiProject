import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { authService } from '../services/api';
import AdminLayout from './AdminLayout';

function AdminRoute() {
  // Check if user is authenticated and is an admin
  if (!authService.isLoggedIn()) {
    return <Navigate to="/login" />;
  }

  if (!authService.isAdmin()) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
}

export default AdminRoute;
