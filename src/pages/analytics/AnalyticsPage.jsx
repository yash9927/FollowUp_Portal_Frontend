import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fetchAnalyticsData } from '../../api/analyticsApi';
import MetricsCards from '../../components/analytics/MetricsCards';
import ConversionChart from '../../components/analytics/ConversionChart';
import FollowupSuccessChart from '../../components/analytics/FollowupSuccessChart';
import StatusDistribution from '../../components/analytics/StatusDistribution';
import LeadSourceChart from '../../components/analytics/LeadSourceChart';
import DateRangePicker from '../../components/analytics/DateRangePicker';
import ExportReport from '../../components/analytics/ExportReport';

const AnalyticsPage = () => {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().setDate(new Date().getDate() - 30)),
    endDate: new Date(),
  });

  const [analyticsData, setAnalyticsData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const data = await fetchAnalyticsData(
          dateRange.startDate.toISOString(),
          dateRange.endDate.toISOString()
        );
        setAnalyticsData(data);
      } catch (error) {
        console.error('Error fetching analytics:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [dateRange]);

  if (isLoading || !analyticsData) {
    return (
      <div className="w-full min-h-full flex items-center justify-center p-10">
        <div className="text-secondary-500 font-medium">Loading Analytics...</div>
      </div>
    );
  }

  const charts = analyticsData.charts || {};
  const insights = analyticsData.insights || {};
  const recs = Array.isArray(insights.recommendations) ? insights.recommendations : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 md:p-8 space-y-6"
    >
      <div className="w-full bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
        <div className="w-full bg-primary-900 px-6 flex justify-between items-center">
          <div className="text-sm py-3 font-semibold text-white tracking-wide uppercase">
            Analytics Dashboard
          </div>
          <ExportReport />
        </div>

        <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white">
          <p className="text-portal-body text-secondary-500">
            Track your business performance and follow-up effectiveness
          </p>
          <div className="flex items-center gap-3">
            <DateRangePicker dateRange={dateRange} onDateChange={setDateRange} />
          </div>
        </div>
      </div>

      <MetricsCards metricsData={analyticsData.metrics} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ConversionChart data={charts.conversionTrend} />
        <FollowupSuccessChart data={charts.followupWeekly} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StatusDistribution data={charts.statusDistribution} />
        <LeadSourceChart data={charts.leadByService} />
      </div>

      <div className="bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
        <div className="bg-primary-900 px-6 py-3">
          <div className="text-sm font-semibold text-white tracking-wide uppercase">Key Insights</div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="text-sm font-semibold text-secondary-700 uppercase">Follow-up effectiveness</div>
              <ul className="space-y-2">
                <li className="flex items-center justify-between py-2 border-b border-secondary-100">
                  <span className="text-portal-body text-secondary-600">Average follow-ups per customer</span>
                  <span className="text-portal-body font-semibold text-secondary-900">
                    {insights.avgFollowupsPerCustomer ?? '—'}
                  </span>
                </li>
                <li className="flex items-center justify-between py-2 border-b border-secondary-100">
                  <span className="text-portal-body text-secondary-600">Conversion rate (closed / all in range)</span>
                  <span className="text-portal-body font-semibold text-green-600">
                    {insights.conversionRateAfterFollowup ?? '—'}
                  </span>
                </li>
                <li className="flex items-center justify-between py-2 border-b border-secondary-100">
                  <span className="text-portal-body text-secondary-600">Best time for follow-ups (completed)</span>
                  <span className="text-portal-body font-semibold text-secondary-900">
                    {insights.bestTimeForFollowups ?? '—'}
                  </span>
                </li>
                <li className="flex items-center justify-between py-2 border-b border-secondary-100">
                  <span className="text-portal-body text-secondary-600">Top completed channel</span>
                  <span className="text-portal-body font-semibold text-secondary-900">
                    {insights.topCompletedChannel ?? '—'}
                  </span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <div className="text-sm font-semibold text-secondary-700 uppercase">Recommendations</div>
              <ul className="space-y-2">
                {recs.length === 0 ? (
                  <li className="text-portal-body text-secondary-500">No recommendations yet.</li>
                ) : (
                  recs.map((line, i) => (
                    <li key={i} className="flex items-start gap-2 py-2 border-b border-secondary-100">
                      <span className="text-primary-600 text-lg">•</span>
                      <span className="text-portal-body text-secondary-600">{line}</span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AnalyticsPage;
