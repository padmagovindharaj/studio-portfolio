// Runs on every Vercel build: applies migrations and upserts seed content
// when DATABASE_URL is set; does nothing otherwise.
import { spawnSync } from 'node:child_process';

if (!process.env.DATABASE_URL) {
  console.log('[db] DATABASE_URL not set: skipping migrate/seed (site will use bundled content).');
  process.exit(0);
}
for (const script of ['db/migrate.js', 'db/seed.js']) {
  const r = spawnSync(process.execPath, [script], { stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
