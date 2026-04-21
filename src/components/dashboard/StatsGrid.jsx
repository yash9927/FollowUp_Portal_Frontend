import React from 'react';
import StatCard from './StatCard';

const StatsGrid = ({ statsData, isLoading }) => {
  // If API is loading, you could show a skeleton, but for now we just show 0s or wait
  if (isLoading || !statsData) {
    return <div className="text-center p-4 text-secondary-500">Loading statistics...</div>;
  }

  // Map the MongoDB data to your exact UI structure
  const stats = [
    { title: 'Total Customers', value: statsData.totalCustomers, change: '', icon: 'users' },
    { title: 'Active Leads', value: statsData.totalLeads, change: '', icon: 'trending-up' },
    { title: 'Closed Deals', value: statsData.totalClosed || 0, change: `Win Rate: ${statsData.conversionRate}%`, icon: 'check-circle' },
    { title: "Pending Follow-ups", value: statsData.pendingFollowups, change: '', icon: 'calendar' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <StatCard key={stat.title} {...stat} index={index} />
      ))}
    </div>
  );
};

export default StatsGrid;