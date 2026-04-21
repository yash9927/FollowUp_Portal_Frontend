import api from '../api/httpClient';

// Communication & Template API Methods
export const communicationApi = {
  getCommunications: () => api.get('/communications'),
  logCommunication: (data) => api.post('/communications', data),
  sendCommunication: (data) => api.post('/communications/log', data),
  getTemplates: () => api.get('/templates'),
  createTemplate: (data) => api.post('/templates', data),
  updateTemplate: (id, data) => api.put(`/templates/${id}`, data),
  deleteTemplate: (id) => api.delete(`/templates/${id}`),
};

export const metaApi = {
  getCustomerStatuses: () => api.get('/meta/customer-statuses'),
  getServices: () => api.get('/meta/services'),
  getFollowupTypes: () => api.get('/meta/followup-types'),
  getFollowupPriorities: () => api.get('/meta/followup-priorities'),
  getFollowupStatuses: () => api.get('/meta/followup-statuses'),
  getCommunicationTypes: () => api.get('/meta/communication-types'),
  getTemplateTypes: () => api.get('/meta/template-types'),
};

export default api;
