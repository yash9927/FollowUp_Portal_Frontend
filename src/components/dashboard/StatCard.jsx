import React from 'react';
import { 
  UsersIcon, 
  ArrowTrendingUpIcon, 
  CheckCircleIcon, 
  CalendarIcon 
} from '@heroicons/react/24/outline';

const iconMap = {
  users: UsersIcon,
  'trending-up': ArrowTrendingUpIcon,
  'check-circle': CheckCircleIcon,
  calendar: CalendarIcon,
};

const StatCard = ({ title, value, change, icon, index }) => {
  const Icon = iconMap[icon] || UsersIcon;
  const isPositive = change?.startsWith('+');
  const changeColor = isPositive ? 'text-green-600' : 'text-red-600';
  
  // Animation delay based on index
  const delay = index * 0.1;

  return (
    <div 
      className="bg-white rounded-lg shadow-md border border-secondary-100 p-6 hover:shadow-lg transition-all duration-300 animate-fadeIn"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-portal-label text-secondary-500 uppercase tracking-wider">{title}</p>
          <p className="text-sm font-bold text-secondary-900 mt-2">{value}</p>
        </div>
        <div className="p-3 bg-primary-50 rounded-xl">
          <Icon className="h-6 w-6 text-primary-600" />
        </div>
      </div>
      {change && (
        <div className="mt-4 flex items-center">
          <span className={`text-sm font-semibold ${changeColor}`}>{change}</span>
          <span className="text-sm text-secondary-400 ml-2">from last month</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;