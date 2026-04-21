import api from './httpClient';

export const fetchAllCustomers = async () => {
  const { data } = await api.get('/customers');
  return data.listData;
};

export const searchCustomersApi = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.search) params.set('search', filters.search);
  if (filters.status) params.set('status', filters.status);
  if (filters.service) params.set('service', filters.service);
  const qs = params.toString();
  const { data } = await api.get(qs ? `/customers/search?${qs}` : '/customers/search');
  return data.listData;
};

export const createNewCustomer = async (customerData) => {
  const { data } = await api.post('/customers', customerData);
  return data.listData[0];
};

export const fetchCustomerById = async (id) => {
  const { data } = await api.get(`/customers/${id}`);
  return data.listData[0];
};

export const updateCustomerById = async (id, customerData) => {
  const { data } = await api.put(`/customers/${id}`, customerData);
  return data.listData[0];
};

export const removeCustomerById = async (id) => {
  await api.delete(`/customers/${id}`);
  return id;
};
