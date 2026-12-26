const API_ORIGIN =
  window.location.port === '5000' ? '' : 'http://localhost:5000';

export function getToken() {
  return localStorage.getItem('skillpath_token');
}

export function setToken(token) {
  if (token) localStorage.setItem('skillpath_token', token);
  else localStorage.removeItem('skillpath_token');
}

export async function api(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_ORIGIN}/api${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}
