import { hasDatabase, query } from '../server/lib/db.js';
import { route } from '../server/lib/http.js';

export default route({
  async GET() {
    if (!hasDatabase()) return { ok: true, database: 'not configured (serving seed content)' };
    await query('SELECT 1');
    return { ok: true, database: 'connected' };
  },
});
