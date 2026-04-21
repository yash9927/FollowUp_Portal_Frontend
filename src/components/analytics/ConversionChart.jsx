import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const leads = payload[0]?.value ?? 0;
    const conv = payload[1]?.value ?? 0;
    const rate = leads ? ((conv / leads) * 100).toFixed(1) : '0';
    return (
      <div className="bg-white border border-secondary-200 rounded-lg shadow-lg p-3">
        <p className="text-portal-label text-secondary-500 mb-1">{label}</p>
        <p className="text-portal-body text-primary-600">New records: {leads}</p>
        <p className="text-portal-body text-green-600">Closed in month: {conv}</p>
        <p className="text-portal-body text-secondary-700 mt-1 font-semibold">Rate: {rate}%</p>
      </div>
    );
  }
  return null;
};

const ConversionChart = ({ data = [] }) => {
  const chartData = data.length ? data : [{ month: '—', leads: 0, conversions: 0 }];
  const hasReal = data.length > 0 && data.some((d) => (d.leads ?? 0) > 0 || (d.conversions ?? 0) > 0);

  return (
    <div className="bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
      <div className="bg-primary-900 px-6 py-3">
        <div className="text-sm font-semibold text-white tracking-wide uppercase">
          Lead &amp; close trend (last 6 months)
        </div>
      </div>
      <div className="p-6">
        {!hasReal && (
          <p className="text-sm text-secondary-500 mb-3">
            New customers per month vs customers marked closed with an update in that month. Add data to see trends.
          </p>
        )}
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={{ stroke: '#e5e7eb' }} />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="leads"
                name="New records"
                stroke="#1e5fd9"
                strokeWidth={2}
                dot={{ fill: '#1e5fd9', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="conversions"
                name="Closed"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary-600" />
            <span className="text-portal-tiny text-secondary-600">New customers</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-portal-tiny text-secondary-600">Closed (updated)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversionChart;
