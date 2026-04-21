import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = {
  lead: '#1e5fd9',
  interested: '#10b981',
  negotiation: '#f59e0b',
  closed: '#8b5cf6',
  'not-interested': '#ef4444'
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white border border-secondary-200 rounded-lg shadow-lg p-3">
        <p className="text-portal-label text-secondary-500 mb-1">{data.name}</p>
        <p className="text-portal-body text-secondary-900 font-semibold">Count: {data.value}</p>
        <p className="text-portal-tiny text-secondary-500">Percentage: {data.percentage}%</p>
      </div>
    );
  }
  return null;
};

// Accept the pre-calculated data from the API
const StatusDistribution = ({ data = [] }) => {
  
  // Calculate total for the label
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
      <div className="bg-primary-900 px-6 py-3">
        <div className="text-sm font-semibold text-white tracking-wide uppercase">
          Customer Status Distribution
        </div>
      </div>
      <div className="p-6">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => {
                  const colorKey = entry.name.toLowerCase().replace(/\s+/g, '-');
                  return (
                  <Cell key={`cell-${index}`} fill={COLORS[colorKey] || COLORS[entry.name.toLowerCase()] || '#9ca3af'} />
                  );
                })}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value) => <span className="text-portal-body text-secondary-600">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 text-center">
          <p className="text-portal-tiny text-secondary-500">Total Customers: {total}</p>
        </div>
      </div>
    </div>
  );
};

export default StatusDistribution;