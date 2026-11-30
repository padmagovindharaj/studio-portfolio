import { readdir, readFile } from 'node:fs/promises';
import { closePool, query } from '../server/lib/db.js';

const dir = new URL('./migrations/', import.meta.url);
const files = (await readdir(dir)).filter((f) => f.endsWith('.sql')).sort();
for (const file of files) {
  await query(await readFile(new URL(file, dir), 'utf8'));
  console.log(`applied ${file}`);
}
await closePool();
