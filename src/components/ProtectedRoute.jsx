import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user } = useContext(AuthContext);

  // Ako nije ulogovan, preusmeri na login
  if (!user) return <Navigate to="/login" />;

  // Ako postoji role i nije dozvoljena, preusmeri na home
  if (allowedRole && user.role !== allowedRole) return <Navigate to="/" />;

  return children;
};

export default ProtectedRoute;