// Thin wrapper around fetch for the Node API under /api.

export class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

async function request(path, { method = 'GET', body, signal } = {}) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      signal,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new ApiError(0, 'Could not reach the server. Check your connection and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, data.error ?? 'Something went wrong.', data.details);
  return data;
}

export const api = {
  getWork: (opts) => request('/work', opts),
  getProject: (slug, opts) => request(`/projects/${encodeURIComponent(slug)}`, opts),
  sendEnquiry: (payload) => request('/contact', { method: 'POST', body: payload }),
};
