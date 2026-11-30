// Local stand-in for Vercel Functions: maps /api/* to the files in /api.
// `vercel dev` works too; this just avoids needing the Vercel CLI.
import http from 'node:http';
import health from '../api/health.js';
import work from '../api/work.js';
import contact from '../api/contact.js';
import project from '../api/projects/[slug].js';

const routes = [
  { pattern: /^\/api\/health\/?$/, handler: health },
  { pattern: /^\/api\/work\/?$/, handler: work },
  { pattern: /^\/api\/contact\/?$/, handler: contact },
  { pattern: /^\/api\/projects\/([^/]+)\/?$/, handler: project, params: ['slug'] },
];

export function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const match = routes.map((r) => ({ r, m: url.pathname.match(r.pattern) })).find((x) => x.m);
    if (!match) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'Not found.' }));
    }
    req.query = Object.fromEntries(url.searchParams);
    (match.r.params ?? []).forEach((name, i) => (req.query[name] = decodeURIComponent(match.m[i + 1])));
    await match.r.handler(req, res);
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.API_PORT ?? 3001);
  createServer().listen(port, () => console.log(`API ready on http://localhost:${port}/api`));
}
