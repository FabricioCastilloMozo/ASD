import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api';

export async function login(email, password) {
  const res = await axios.post(`${API_BASE}/token/`, { username: email, password });
  return res.data;
}

export async function createTestUser(email, password) {
  const res = await axios.post(`${API_BASE}/create-test-user/`, { email, password });
  return res.data;
}

export async function getUser(uid, accessToken) {
  const res = await axios.get(`${API_BASE}/users?uid=${encodeURIComponent(uid)}`, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  return res.data;
}

export async function upsertUser(data, accessToken) {
  const res = await axios.post(`${API_BASE}/users/upsert`, data, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  return res.data;
}
