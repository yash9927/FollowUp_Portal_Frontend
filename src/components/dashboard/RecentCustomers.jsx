import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UsersIcon, EyeIcon } from '@heroicons/react/24/outline';
import { useCustomers } from '../../hooks/useCustomers'; // Import the real data hook

const statusColors = {
  lead: 'bg-blue-100 text-blue-700',
  interested: 'bg-green-100 text-green-700',
  negotiation: 'bg-yellow-100 text-yellow-700',
  closed: 'bg-purple-100 text-purple-700',
};

const RecentCustomers = () => {
  const navigate = useNavigate();
  const { customers } = useCustomers(); // Get real customers from Redux

  // Get the top 5 most recent customers (Assuming the backend already sorts them by date descending)
  const recentCustomers = customers.slice(0, 5);

  return (
    <div className="bg-white rounded-lg shadow-md border border-secondary-100 overflow-hidden">
      <div className="bg-primary-900 px-6 py-3">
        <div className="text-sm font-semibold text-white tracking-wide uppercase">
            Recent Customers
        </div>
        <p className="text-primary-200 text-sm mt-1">Latest additions</p>
      </div>
      
      <div className="divide-y divide-secondary-100">
        {recentCustomers.length === 0 ? (
          <div className="px-6 py-8 text-center text-secondary-500 text-sm">
            No customers found. Add your first customer!
          </div>
        ) : (
          recentCustomers.map((customer) => (
            <div key={customer._id || customer.id} className="px-6 py-4 flex items-center justify-between hover:bg-secondary-50 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <UsersIcon className="h-4 w-4 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-secondary-900">{customer.name}</p>
                  <p className="text-sm text-secondary-500">{customer.phone}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-2 py-1 text-sm font-medium rounded-full ${statusColors[customer.status] || 'bg-gray-100 text-gray-700'}`}>
                  {customer.status}
                </span>
                <button 
                  // Make sure to use the MongoDB _id here!
                  onClick={() => navigate(`/customers/${customer._id || customer.id}`)}
                  className="p-1.5 text-secondary-400 hover:text-primary-600 transition-colors"
                >
                  <EyeIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentCustomers;