import { hasDatabase, query } from '../lib/db.js';
import { projects as seedProjects, workItems as seedWork } from '../data/seed.js';

let warned = false;
function usingSeed() {
  if (hasDatabase()) return false;
  if (!warned) {
    console.warn('[db] DATABASE_URL not set: serving bundled seed content (read-only).');
    warned = true;
  }
  return true;
}

const toWorkItem = (r) => ({
  id: r.id,
  projectSlug: r.project_slug,
  title: r.title,
  description: r.description,
  categories: r.categories,
  status: r.status,
  art: r.art,
  wide: r.wide,
  sortOrder: r.sort_order,
});

const toProject = (r) => ({
  slug: r.slug,
  name: r.name,
  layout: r.layout,
  nextSlug: r.next_slug,
  nextName: r.next_name ?? null,
  details: r.details,
});

export async function listWorkItems() {
  if (usingSeed()) return seedWork;
  const { rows } = await query(
    `SELECT id, project_slug, title, description, categories, status, art, wide, sort_order
       FROM work_items WHERE published ORDER BY sort_order, created_at`,
  );
  return rows.map(toWorkItem);
}

export async function getProject(slug) {
  if (usingSeed()) {
    const p = seedProjects.find((x) => x.slug === slug);
    if (!p) return null;
    const next = seedProjects.find((x) => x.slug === p.nextSlug);
    return { ...p, nextName: next?.name ?? null };
  }
  const { rows } = await query(
    `SELECT p.slug, p.name, p.layout, p.next_slug, p.details, n.name AS next_name
       FROM projects p LEFT JOIN projects n ON n.slug = p.next_slug AND n.published
      WHERE p.slug = $1 AND p.published`,
    [slug],
  );
  return rows[0] ? toProject(rows[0]) : null;
}
