import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const skipAuth = import.meta.env.VITE_SKIP_AUTH === 'true';

const PublicRoute = () => {
  const token = useSelector((state) => state.auth.token);

  if (skipAuth) {
    return <Navigate to="/dashboard" replace />;
  }

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;