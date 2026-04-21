import React from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const row = payload[0].payload;
    return (
      <div className="bg-white border border-secondary-200 rounded-lg shadow-lg p-3">
        <p className="text-portal-label text-secondary-500 mb-1">{row.source}</p>
        <p className="text-portal-body text-secondary-600">
          {row.count != null ? `${row.count} customers` : ''}
        </p>
        <p className="text-portal-body text-primary-600 font-semibold">Share: {payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

const LeadSourceChart = ({ data = [] }) => {
  const hasReal = data.length > 0 && data.some((d) => (d.value ?? 0) > 0 || (d.count ?? 0) > 0);
  const chartData =
    data.length > 0
      ? data
      : [{ source: 'No data', value: 0, count: 0 }];

  return (
    <div className="bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
      <div className="bg-primary-900 px-6 py-3">
        <div className="text-sm font-semibold text-white tracking-wide uppercase">
          Customers by service
        </div>
      </div>
      <div className="p-6">
        {!hasReal && (
          <p className="text-sm text-secondary-500 mb-3">
            Distribution of customers by the service field. Add customers to see the mix.
          </p>
        )}
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="source" tick={{ fontSize: 10, fill: '#6b7280' }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9, fill: '#6b7280' }} />
              <Radar
                name="Share %"
                dataKey="value"
                stroke="#1e5fd9"
                fill="#1e5fd9"
                fillOpacity={0.6}
              />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 text-center">
          <p className="text-portal-tiny text-secondary-500">Percentage of customers in the selected date range</p>
        </div>
      </div>
    </div>
  );
};

export default LeadSourceChart;
