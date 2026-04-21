import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { Routes, Route } from 'react-router-dom';

import { fetchCustomers } from './store/slices/customerSlice';
import { fetchFollowups } from './store/slices/followupSlice';
import { fetchCommunications, fetchTemplates } from './store/slices/communicationSlice';

import PrivateRoute from "./routes/PrivateRoute";
import PublicRoute from "./routes/PublicRoute"; 
import MainLayout from "./components/layout/MainLayout";

import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import CustomersPage from "./pages/customers/CustomersPage";
import CustomerDetailPage from "./components/communication/CustomerDetailPage";
import FollowupsPage from "./pages/followups/FollowupsPage";
import CalendarViewPage from "./pages/followups/CalendarViewPage";
import AnalyticsPage from "./pages/analytics/AnalyticsPage";
import SettingsPage from "./pages/settings/SettingsPage";
import TemplatesPage from './pages/settings/TemplatesPage';
import CommunicationHistoryPage from './pages/communication/CommunicationHistoryPage';
import NotificationSettingsPage from './pages/settings/NotificationSettingsPage';

function App() {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const skipAuth = import.meta.env.VITE_SKIP_AUTH === 'true';

  // 1. Create a "lock" to track if we have already fetched the initial data
  const hasFetched = useRef(false);

  useEffect(() => {
    // 2. Only fetch if authorized AND we haven't fetched yet
    if ((token || skipAuth) && !hasFetched.current) {
      dispatch(fetchCustomers());
      dispatch(fetchFollowups());
      dispatch(fetchCommunications());
      dispatch(fetchTemplates());
      
      // 3. Lock it down so it doesn't loop
      hasFetched.current = true;
    }

    // 4. Reset the lock if the user logs out
    if (!token && !skipAuth) {
      hasFetched.current = false;
    }
  }, [dispatch, token, skipAuth]);

  return (
    <>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#fff',
            color: '#1f2937',
            borderRadius: '8px',
            padding: '12px 16px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            fontSize: '13px',
            fontWeight: '500',
          },
        }}
      />
      
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route element={<PrivateRoute />}>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="customers" element={<CustomersPage />} />
            <Route path="customers/:id" element={<CustomerDetailPage />} />
            <Route path="followups" element={<FollowupsPage />} />
            <Route path="followups/calendar" element={<CalendarViewPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="settings/templates" element={<TemplatesPage />} />
            <Route path="settings/notifications" element={<NotificationSettingsPage />} />
            <Route path="communication/history" element={<CommunicationHistoryPage />} />
          </Route>
        </Route>

        <Route path="*" element={<div className="p-8 text-center text-red-500">404 - Page Not Found</div>} />
      </Routes>
    </>
  );
}

export default App;