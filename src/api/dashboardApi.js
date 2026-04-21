import api from './httpClient';

export const fetchDashboardStats = async () => {
  const { data } = await api.get('/dashboard/stats');
  return data.listData[0];
};
