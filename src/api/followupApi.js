import api from './httpClient';

export const fetchAllFollowups = async () => {
  const { data } = await api.get('/followups');
  return data.listData;
};

export const createNewFollowup = async (followupData) => {
  const { data } = await api.post('/followups', followupData);
  return data.listData[0];
};

export const updateFollowupById = async (id, followupData) => {
  const { data } = await api.put(`/followups/${id}`, followupData);
  return data.listData[0];
};

export const removeFollowupById = async (id) => {
  await api.delete(`/followups/${id}`);
  return id;
};

export const completeFollowupById = async (id) => {
  const { data } = await api.patch(`/followups/${id}/complete`);
  return data.listData[0];
};
