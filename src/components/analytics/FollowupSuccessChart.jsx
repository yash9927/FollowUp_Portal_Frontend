import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const completed = payload[0]?.value || 0;
    const missed = payload[1]?.value || 0;
    const total = completed + missed;
    const successRate = total > 0 ? ((completed / total) * 100).toFixed(0) : 0;

    return (
      <div className="bg-white border border-secondary-200 rounded-lg shadow-lg p-3">
        <p className="text-portal-label text-secondary-500 mb-1">{label}</p>
        <p className="text-portal-body text-green-600">Completed: {completed}</p>
        <p className="text-portal-body text-red-600">Pending: {missed}</p>
        <p className="text-portal-body text-primary-600 mt-1 font-semibold">
          Completion share: {successRate}%
        </p>
      </div>
    );
  }
  return null;
};

const FollowupSuccessChart = ({ data = [] }) => {
  const chartData = data.length ? data : [{ day: '—', completed: 0, missed: 0 }];
  const hasReal = data.length > 0 && data.some((d) => (d.completed ?? 0) + (d.missed ?? 0) > 0);

  return (
    <div className="bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
      <div className="bg-primary-900 px-6 py-3">
        <div className="text-sm font-semibold text-white tracking-wide uppercase">
          Follow-ups by day (last 7 days)
        </div>
      </div>
      <div className="p-6">
        {!hasReal && (
          <p className="text-sm text-secondary-500 mb-3">
            Completed vs still-pending follow-ups scheduled on each day. Schedule follow-ups to populate this chart.
          </p>
        )}
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 10, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={{ stroke: '#e5e7eb' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="missed" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-portal-tiny text-secondary-600">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-portal-tiny text-secondary-600">Pending</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FollowupSuccessChart;
