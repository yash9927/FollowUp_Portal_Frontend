import api from './httpClient';

export const fetchAnalyticsData = async (startDateIso, endDateIso) => {
  const params = {};
  if (startDateIso) params.startDate = startDateIso;
  if (endDateIso) params.endDate = endDateIso;
  const { data } = await api.get('/analytics', { params });
  return data.listData[0];
};
