import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ roles = [] }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // if roles provided, ensure user.role is allowed
  if (roles.length && !roles.includes(user.role)) {
    return <div className="p-8">Unauthorized</div>;
  }

  return <Outlet />;
}
