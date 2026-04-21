import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fetchDashboardStats } from '../../api/dashboardApi';
import StatsGrid from '../../components/dashboard/StatsGrid';
import TodayFollowups from '../../components/dashboard/TodayFollowups';
import RecentCustomers from '../../components/dashboard/RecentCustomers';
import QuickActions from '../../components/dashboard/QuickActions';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch the real data from MongoDB when the dashboard loads
  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await fetchDashboardStats();
        setStats(data);
      } catch (error) {
        console.error("Failed to load dashboard stats", error);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full flex flex-col justify-start min-h-full p-4 md:p-6 space-y-5"
    >
      <div className="w-full bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
        <div className="w-full bg-primary-900 px-6 py-3 flex justify-between items-center">
          <div className="text-sm font-semibold text-white tracking-wide uppercase">
            Dashboard Overview
          </div>
        </div>

        <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white">
          <div className="text-portal-body text-secondary-500">
            Welcome back! Here's a quick look at your business today.
          </div>
        </div>
      </div>

      {/* Pass the real stats down to the grid */}
      <StatsGrid statsData={stats?.cards} isLoading={loading} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <TodayFollowups />
        
        <div className="flex flex-col space-y-5">
          {/* We will update RecentCustomers to pull real data next */}
          <RecentCustomers /> 
          <QuickActions />
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardPage;