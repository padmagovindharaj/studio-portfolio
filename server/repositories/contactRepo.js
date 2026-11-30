import { query } from '../lib/db.js';

export async function countRecentByEmail(email, minutes = 60) {
  const { rows } = await query(
    `SELECT count(*)::int AS n FROM contact_messages
      WHERE email = $1 AND created_at > now() - make_interval(mins => $2)`,
    [email, minutes],
  );
  return rows[0].n;
}

export async function createMessage({ name, email, website, projectType, message, userAgent }) {
  const { rows } = await query(
    `INSERT INTO contact_messages (name, email, website, project_type, message, user_agent)
     VALUES ($1, $2, NULLIF($3, ''), $4, $5, $6)
     RETURNING id, created_at`,
    [name, email, website, projectType, message, userAgent?.slice(0, 300) ?? null],
  );
  return { id: Number(rows[0].id), createdAt: rows[0].created_at };
}
