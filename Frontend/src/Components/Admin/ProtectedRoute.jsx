import React from 'react';
import { Navigate } from 'react-router-dom';
import { AdminAuthProvider } from './AdminAuthContext';

const ProtectedRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    // Check authentication status
    const checkAuth = () => {
      const token = localStorage.getItem('adminToken');
      const user = localStorage.getItem('adminUser');
      
      if (token && user) {
        try {
          const userData = JSON.parse(user);
          if (userData.role === 'Admin') {
            setIsAuthenticated(true);
          }
        } catch (error) {
          console.error('Error parsing user data:', error);
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

const ProtectedRouteWrapper = ({ children }) => {
  return (
    <AdminAuthProvider>
      <ProtectedRoute>{children}</ProtectedRoute>
    </AdminAuthProvider>
  );
};

export default ProtectedRouteWrapper;
