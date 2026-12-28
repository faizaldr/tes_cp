import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const seed = JSON.parse(await readFile(resolve(root, 'public/database/seed.json'), 'utf8'));
const manifest = JSON.parse(await readFile(resolve(root, 'public/database/manifest.json'), 'utf8'));
const errors = [];
if (seed.schemaVersion !== manifest.schemaVersion) errors.push('schema version mismatch');
for (const table of manifest.tables) if (!Array.isArray(seed.tables[table])) errors.push(`missing table array: ${table}`);
if (seed.tables.questions.length !== 110) errors.push(`expected 110 demo questions, got ${seed.tables.questions.length}`);
if (seed.tables.questions.some((question) => question.options?.length !== 5)) errors.push('every demo question must contain five options');
if (seed.tables.users.some((user) => Object.hasOwn(user, 'password') || Object.hasOwn(user, 'password_hash'))) errors.push('seed data must not include passwords');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Seed valid: schema v${seed.schemaVersion}, ${manifest.tables.length} tables, ${seed.tables.questions.length} questions, no password fields.`);
}
