import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusIcon, ChatBubbleLeftIcon, ArrowUpTrayIcon, UserPlusIcon, CalendarIcon } from '@heroicons/react/24/outline';

const actions = [
  { name: 'Add Customer', icon: UserPlusIcon, path: '/customers', color: 'bg-primary-600', bgColor: 'bg-primary-50', textColor: 'text-primary-600' },
  { name: 'Schedule Follow-up', icon: CalendarIcon, path: '/followups', color: 'bg-emerald-600', bgColor: 'bg-emerald-50', textColor: 'text-emerald-600' },
  { name: 'Import Customers', icon: ArrowUpTrayIcon, path: '#', color: 'bg-purple-600', bgColor: 'bg-purple-50', textColor: 'text-purple-600' },
];

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-lg shadow-md border border-secondary-100 overflow-hidden">
      <div className="bg-primary-900 px-6 py-3">
       <div className="text-sm font-semibold text-white tracking-wide uppercase">
            Quick Actions
          </div>
        <p className="text-primary-200 text-sm mt-1">Common tasks</p>
      </div>
      <div className="p-4 space-y-2">
        {actions.map((action) => (
          <button
            key={action.name}
            onClick={() => action.path !== '#' && navigate(action.path)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-secondary-50 transition-all duration-200 group"
          >
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${action.bgColor} group-hover:scale-110 transition-transform`}>
                <action.icon className={`h-5 w-5 ${action.textColor}`} />
              </div>
              <span className="text-sm font-medium text-secondary-700 group-hover:text-secondary-900">
                {action.name}
              </span>
            </div>
            <svg className="h-4 w-4 text-secondary-400 group-hover:text-secondary-600 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;