// Small helpers so handlers run the same on Vercel Functions and the local dev server.

export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

const MAX_BODY_BYTES = 32 * 1024;

export async function readJson(req) {
  // Vercel parses the body for us; the dev server does not.
  if (req.body !== undefined) {
    if (typeof req.body === 'string') return safeParse(req.body);
    return req.body ?? {};
  }
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > MAX_BODY_BYTES) throw new HttpError(413, 'Request body too large.');
  }
  return raw ? safeParse(raw) : {};
}

function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    throw new HttpError(400, 'Request body must be valid JSON.');
  }
}

/**
 * Wraps a map of { METHOD: handler } into one request handler with
 * method checks, caching headers and consistent error responses.
 */
export function route(methods, { cache } = {}) {
  return async function handler(req, res) {
    const fn = methods[req.method];
    if (!fn) {
      res.setHeader('Allow', Object.keys(methods).join(', '));
      return sendJson(res, 405, { error: 'Method not allowed.' });
    }
    try {
      if (cache && req.method === 'GET') res.setHeader('Cache-Control', cache);
      const result = await fn(req, res);
      if (!res.writableEnded) sendJson(res, result?.status ?? 200, result?.body ?? result);
    } catch (err) {
      const status = err instanceof HttpError ? err.status : 500;
      if (status >= 500) console.error('[api]', err);
      sendJson(res, status, {
        error: status >= 500 ? 'Something went wrong on our side. Please try again.' : err.message,
        ...(err.details ? { details: err.details } : {}),
      });
    }
  };
}
