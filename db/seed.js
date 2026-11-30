// Upserts the portfolio content from server/data/seed.js. Safe to re-run.
import { closePool, getPool } from '../server/lib/db.js';
import { projects, workItems } from '../server/data/seed.js';

const client = await getPool().connect();
try {
  await client.query('BEGIN');
  for (const p of projects) {
    await client.query(
      `INSERT INTO projects (slug, name, layout, next_slug, details)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, layout = EXCLUDED.layout,
         next_slug = EXCLUDED.next_slug, details = EXCLUDED.details, updated_at = now()`,
      [p.slug, p.name, p.layout, p.nextSlug, p.details],
    );
  }
  for (const w of workItems) {
    await client.query(
      `INSERT INTO work_items (id, project_slug, title, description, categories, status, art, wide, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (id) DO UPDATE SET project_slug = EXCLUDED.project_slug, title = EXCLUDED.title,
         description = EXCLUDED.description, categories = EXCLUDED.categories, status = EXCLUDED.status,
         art = EXCLUDED.art, wide = EXCLUDED.wide, sort_order = EXCLUDED.sort_order`,
      [w.id, w.projectSlug, w.title, w.description, w.categories, w.status, w.art, w.wide, w.sortOrder],
    );
  }
  await client.query('COMMIT');
  console.log(`seeded ${projects.length} projects and ${workItems.length} work items`);
} catch (err) {
  await client.query('ROLLBACK');
  throw err;
} finally {
  client.release();
  await closePool();
}
