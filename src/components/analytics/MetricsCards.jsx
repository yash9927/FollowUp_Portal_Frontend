import React from 'react';
import { 
  UsersIcon, ChartBarIcon, CheckCircleIcon, ClockIcon,
  ArrowTrendingUpIcon, XCircleIcon
} from '@heroicons/react/24/outline';

const MetricCard = ({ title, value, change, icon, color }) => {
  const isPositive = change?.startsWith('+');
  
  return (
    <div className="bg-white rounded-lg border border-secondary-200 shadow-sm p-6 hover:shadow-md transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-portal-label text-secondary-500 uppercase tracking-wider">{title}</p>
          <p className="text-sm font-bold text-secondary-900 mt-2">{value}</p>
          {change && (
            <div className="flex items-center mt-2">
              <span className={`text-portal-tiny font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {change}
              </span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

// Accept the new prop from AnalyticsPage
const MetricsCards = ({ metricsData }) => {
  
  // Map the API data exactly to your UI cards
  const metrics = [
    {
      title: 'Total Customers',
      value: metricsData.totalCustomers || 0,
      change: '',
      icon: <UsersIcon className="h-6 w-6 text-white" />,
      color: 'bg-primary-600'
    },
    {
      title: 'Active Leads',
      value: metricsData.activeLeads || 0,
      change: '',
      icon: <ArrowTrendingUpIcon className="h-6 w-6 text-white" />,
      color: 'bg-emerald-600'
    },
    {
      title: 'Closed Deals',
      value: metricsData.closedDeals || 0,
      change: '',
      icon: <CheckCircleIcon className="h-6 w-6 text-white" />,
      color: 'bg-green-600'
    },
    {
      title: 'Conversion Rate',
      value: `${metricsData.conversionRate || 0}%`,
      change: '',
      icon: <ChartBarIcon className="h-6 w-6 text-white" />,
      color: 'bg-purple-600'
    },
    {
      title: "Today's Follow-ups",
      value: metricsData.todayFollowups || 0,
      change: '',
      icon: <ClockIcon className="h-6 w-6 text-white" />,
      color: 'bg-yellow-600'
    },
    {
      title: 'Completed Follow-ups',
      value: metricsData.completedFollowups || 0,
      change: '',
      icon: <CheckCircleIcon className="h-6 w-6 text-white" />,
      color: 'bg-indigo-600'
    },
    {
      title: 'Overdue Follow-ups',
      value: metricsData.overdueFollowups || 0,
      change: '',
      icon: <XCircleIcon className="h-6 w-6 text-white" />,
      color: 'bg-red-600'
    },
    {
      title: 'Success Rate',
      value: `${metricsData.successRate || 0}%`,
      change: '',
      icon: <ArrowTrendingUpIcon className="h-6 w-6 text-white" />,
      color: 'bg-teal-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
    </div>
  );
};

export default MetricsCards;