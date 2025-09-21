import React from 'react';
import { Navigate } from 'react-router-dom';
import isLoggedIn from '../utils/LoginStatus';

const ProtectedRoute = ({ children }) => {
  if (isLoggedIn()) {
    return children;
  } else {
    alert('Login first to access all features');
    return <Navigate to="/login" replace />;
  }
};

export default ProtectedRoute;