import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function unwrapAuth(body) {
  if (body?.result === true && body.data?.listData?.[0]) {
    return body.data.listData[0];
  }
  throw new Error(body?.message || 'Request failed');
}

export async function loginRequest(email, password) {
  try {
    const { data: body } = await axios.post(`${baseURL}/auth/login`, {
      email,
      password,
    });
    return unwrapAuth(body);
  } catch (e) {
    const msg =
      e.response?.data?.message ||
      e.response?.data?.detailMessage ||
      e.message ||
      'Login failed';
    throw new Error(msg);
  }
}

export async function registerRequest(payload) {
  try {
    const { data: body } = await axios.post(`${baseURL}/auth/register`, payload);
    return unwrapAuth(body);
  } catch (e) {
    const msg =
      e.response?.data?.message ||
      e.response?.data?.detailMessage ||
      e.message ||
      'Registration failed';
    throw new Error(msg);
  }
}