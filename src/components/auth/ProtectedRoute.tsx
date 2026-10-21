import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'superadmin' | 'admin' | 'hospital';
  requireCanApproveHospitals?: boolean;
  requireCanPostEvents?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
  requireCanApproveHospitals,
  requireCanPostEvents,
}) => {
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    // If they don't have the right role, bounce them to their default dashboard
    const redirectPath = user?.role === 'superadmin' || user?.role === 'admin'
      ? '/admin/dashboard'
      : '/hospital/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  if (requireCanApproveHospitals) {
    const isSuperAdmin = user?.role === 'superadmin';
    const canApprove = isSuperAdmin || Boolean(user?.permissions?.canApproveHospitals);
    if (!canApprove) {
      const redirectPath = user?.role === 'superadmin' || user?.role === 'admin'
        ? '/admin/dashboard'
        : '/hospital/dashboard';
      return <Navigate to={redirectPath} replace />;
    }
  }

  if (requireCanPostEvents) {
    const isSuperAdmin = user?.role === 'superadmin';
    const canPost = isSuperAdmin || Boolean(user?.permissions?.canPostEvents);
    if (!canPost) {
      const redirectPath = user?.role === 'superadmin' || user?.role === 'admin'
        ? '/admin/dashboard'
        : '/hospital/dashboard';
      return <Navigate to={redirectPath} replace />;
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;
