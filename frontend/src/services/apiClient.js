/**
 * Centralized API Client for the LAX360 Python FastAPI Backend.
 * Uses relative `/api` (proxied by Vite / Nginx / Vercel) or `VITE_API_BASE_URL` when deployed separately.
 */
const API_BASE =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL) || '';

export const ADMIN_TOKEN_KEY = 'lax360_admin_token_v1';

export function getAdminToken() {
  try {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setAdminToken(token) {
  try {
    if (token) {
      sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    } else {
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

async function request(path, { method = 'GET', body, auth = false, isForm = false } = {}) {
  const headers = {};
  if (!isForm && body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (auth) {
    const token = getAdminToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: isForm ? body : body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const errData = await res.json();
      if (errData?.detail) message = errData.detail;
    } catch {
      // ignore non-json error body
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }

  return res.json();
}

export const apiClient = {
  getPublicConfig: () => request('/api/public/config'),
  submitEnquiry: (payload) => request('/api/enquiries', { method: 'POST', body: payload }),

  login: (email, passcode) =>
    request('/api/admin/login', { method: 'POST', body: { email, passcode } }),
  logout: () => request('/api/admin/logout', { method: 'POST', auth: true }),
  getMe: () => request('/api/admin/me', { auth: true }),
  updatePasscode: (newPasscode) =>
    request('/api/admin/passcode', { method: 'POST', body: { newPasscode }, auth: true }),

  getAdminBootstrap: () => request('/api/admin/bootstrap', { auth: true }),
  saveStoreSection: (sectionKey, value) =>
    request(`/api/admin/store/${encodeURIComponent(sectionKey)}`, {
      method: 'PUT',
      body: { value },
      auth: true,
    }),
  importStoreBulk: (payload) =>
    request('/api/admin/store/import', { method: 'POST', body: payload, auth: true }),
  resetStoreDb: () => request('/api/admin/store/reset', { method: 'POST', auth: true }),

  patchEnquiry: (id, patch) =>
    request(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: patch,
      auth: true,
    }),
  deleteEnquiry: (id) =>
    request(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      auth: true,
    }),

  uploadMediaFiles: (files, pageTag, sectionTag) => {
    const fd = new FormData();
    files.forEach((f) => fd.append('files', f));
    fd.append('pageTag', pageTag || 'Service Categories');
    fd.append('sectionTag', sectionTag || 'Uploaded Asset');
    return request('/api/admin/media/upload', {
      method: 'POST',
      body: fd,
      isForm: true,
      auth: true,
    });
  },
  deleteMediaFile: (id) =>
    request(`/api/admin/media/${encodeURIComponent(id)}`, { method: 'DELETE', auth: true }),

  createAdminUser: (payload) =>
    request('/api/admin/users', { method: 'POST', body: payload, auth: true }),
  deleteAdminUser: (id) =>
    request(`/api/admin/users/${id}`, { method: 'DELETE', auth: true }),
};
