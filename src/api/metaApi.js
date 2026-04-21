import api from './httpClient';

async function fetchOptions(path) {
  const { data } = await api.get(path);
  const row = data.listData?.[0];
  return row?.options ?? [];
}

export const fetchCustomerStatuses = () => fetchOptions('/meta/customer-statuses');
export const fetchServices = () => fetchOptions('/meta/services');
export const fetchFollowupTypes = () => fetchOptions('/meta/followup-types');
export const fetchFollowupPriorities = () => fetchOptions('/meta/followup-priorities');
export const fetchFollowupStatuses = () => fetchOptions('/meta/followup-statuses');
