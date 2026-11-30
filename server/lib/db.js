import pg from 'pg';

const { Pool } = pg;
let pool;

export const hasDatabase = () => Boolean(process.env.DATABASE_URL);

/**
 * One pool per serverless instance. Use the *pooled* connection string from
 * Neon (or any PgBouncer) in production so many short-lived functions share connections.
 */
export function getPool() {
  if (!hasDatabase()) return null;
  if (!pool) {
    const url = process.env.DATABASE_URL;
    const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url) || /sslmode=disable/.test(url);
    pool = new Pool({
      connectionString: url,
      ssl: local ? false : { rejectUnauthorized: true },
      max: Number(process.env.PG_POOL_MAX ?? 3),
      idleTimeoutMillis: 10_000,
    });
  }
  return pool;
}

export async function query(text, params) {
  const p = getPool();
  if (!p) throw new Error('DATABASE_URL is not set.');
  return p.query(text, params);
}

export async function closePool() {
  if (pool) await pool.end();
  pool = undefined;
}
