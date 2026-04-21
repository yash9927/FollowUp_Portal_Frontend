import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const skipAuth = import.meta.env.VITE_SKIP_AUTH === 'true';

const PrivateRoute = () => {
  const token = useSelector((state) => state.auth.token);
  const location = useLocation();

  if (skipAuth) {
    return <Outlet />;
  }

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;
