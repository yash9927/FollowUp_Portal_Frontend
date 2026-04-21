import React from 'react';
import { Outlet } from 'react-router-dom';

const PublicRoute = () => {
  console.log('PublicRoute rendering');
  return <Outlet />;
};

export default PublicRoute;