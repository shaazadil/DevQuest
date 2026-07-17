const API_BASE = import.meta.env.VITE_API_URL || '/api';

function buildHeaders(token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function request(path, { method = 'GET', token, body } = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: buildHeaders(token),
    body: body != null ? JSON.stringify(body) : undefined,
  });

  const contentType = response.headers.get('content-type');
  const data = contentType?.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    const errorMessage = data?.error || response.statusText || 'Request failed';
    throw new Error(errorMessage);
  }

  return data;
}

export async function login(email, password) {
  return request('/auth/login', {
    method: 'POST',
    body: { email, password },
  });
}

export async function register(email, password, username, name) {
  return request('/auth/register', {
    method: 'POST',
    body: { email, password, username, name },
  });
}

export async function me(token) {
  return request('/auth/me', { token });
}

export async function syncProgress(token, gameState) {
  return request('/progress', {
    method: 'PUT',
    token,
    body: { gameState },
  });
}

export async function resetProgress(token) {
  return request('/progress', {
    method: 'DELETE',
    token,
  });
}

export async function updateProfile(token, profile) {
  return request('/profile', {
    method: 'PUT',
    token,
    body: profile,
  });
}

export async function getLeaderboard(token) {
  return request('/leaderboard', { token });
}
