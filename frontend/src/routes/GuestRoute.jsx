import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const GuestRoute = () => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-t-2 border-primary-500"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    // Redirect based on role
    if (user?.role === 'veterinarian') return <Navigate to="/dashboard/vet" replace />;
    if (user?.role === 'farmer') return <Navigate to="/dashboard/farmer" replace />;
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
