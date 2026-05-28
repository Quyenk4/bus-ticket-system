import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * ProtectedRoute component to guard routes based on authentication and roles.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - The component to render if authorized
 * @param {string[]} props.allowedRoles - List of roles that can access this route
 * @param {string} props.redirectTo - Path to redirect if unauthorized (default: /login)
 */
const ProtectedRoute = ({ children, allowedRoles = [], redirectTo = '/customer/login' }) => {
  const { isAuthenticated, loading, roles, isCustomer, isInternal } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect to login but save the current location
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // Role-based access control
  if (allowedRoles.length > 0) {
    const hasPermission = roles.some(role => allowedRoles.includes(role));
    
    if (!hasPermission) {
      // Redirect to their respective home area to prevent loops
      if (isCustomer) {
        return <Navigate to="/customer" replace />;
      }
      if (isInternal) {
        return <Navigate to="/internal" replace />;
      }
      // If neither, send to the specified redirect path
      return <Navigate to={redirectTo} replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
