// Exercises the API handlers through the local dev server with no DATABASE_URL,
// i.e. the read-only seed fallback a fresh Vercel deploy uses.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';

delete process.env.DATABASE_URL;
const { createServer } = await import('../server/dev-server.js');

let server;
let base;
before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  base = `http://localhost:${server.address().port}/api`;
});
after(() => server.close());

test('GET /api/work lists the gallery with filters', async () => {
  const res = await fetch(`${base}/work`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(body.filters.includes('All'));
  assert.ok(body.items.length >= 1);
  assert.ok(body.items.every((i) => i.id && i.title && Array.isArray(i.categories)));
});

test('GET /api/projects/:slug returns a project with its next link', async () => {
  const res = await fetch(`${base}/projects/rudho`);
  assert.equal(res.status, 200);
  const p = await res.json();
  assert.equal(p.layout, 'case-study');
  assert.equal(p.nextName, 'Expense tracker');
});

test('unknown project is a 404', async () => {
  const res = await fetch(`${base}/projects/does-not-exist`);
  assert.equal(res.status, 404);
});

test('POST /api/contact validates input', async () => {
  const res = await fetch(`${base}/contact`, { method: 'POST', body: JSON.stringify({ name: '', email: 'x' }) });
  assert.equal(res.status, 422);
  assert.ok((await res.json()).details.email);
});

test('POST /api/contact without a database explains it is not connected', async () => {
  const res = await fetch(`${base}/contact`, { method: 'POST', body: JSON.stringify({ name: 'Asha', email: 'a@b.co' }) });
  assert.equal(res.status, 503);
});

test('honeypot submissions are accepted silently', async () => {
  const res = await fetch(`${base}/contact`, { method: 'POST', body: JSON.stringify({ name: 'Bot', email: 'a@b.co', company: 'spam' }) });
  assert.equal(res.status, 201);
});

test('wrong method is a 405', async () => {
  const res = await fetch(`${base}/work`, { method: 'DELETE' });
  assert.equal(res.status, 405);
});
