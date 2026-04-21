import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    const body = response.data;
    if (body && body.result === true && body.data) {
      const pag = body.data.pagination?.[0];
      response.data = {
        listData: body.data.listData,
        pagination: pag,
        message: body.message,
      };
    }
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      const skip = import.meta.env.VITE_SKIP_AUTH === 'true';
      if (!skip) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        if (!window.location.pathname.startsWith('/login')) {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;