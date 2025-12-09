const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export async function register(data) {
  const r = await fetch(`${API}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return r.json();
}

export async function login(data) {
  const r = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return r.json();
}

export function authHeaders(token) {
  return { Authorization: `Bearer ${token}` };
}

export async function fetchVideos(page=1) {
  const r = await fetch(`${API}/videos?page=${page}`);
  return r.json();
}

export async function uploadVideo(formData, token) {
  const r = await fetch(`${API}/videos`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData
  });
  return r.json();
}

export async function getVideo(id) {
  const r = await fetch(`${API}/videos/${id}`);
  return r.json();
}
