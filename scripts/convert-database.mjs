import { readFile, writeFile } from 'node:fs/promises';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'public/database');
const manifestPath = resolve(output, 'manifest.json');
const input = process.argv[2];

if (!input || input.toLowerCase().endsWith('.env')) {
  console.error('Usage: npm run db:convert -- <synthetic-database.json> (never provide .env or production data)');
  process.exit(1);
}

const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const parsed = JSON.parse(await readFile(resolve(input), 'utf8'));
if (parsed.schemaVersion !== manifest.schemaVersion) {
  throw new Error(`Input schema version must be ${manifest.schemaVersion}.`);
}
const sourceTables = parsed.tables ?? parsed;
if (!sourceTables || typeof sourceTables !== 'object' || Array.isArray(sourceTables)) {
  throw new Error('Input must be a JSON database object with a tables object.');
}

const tables = Object.fromEntries(manifest.tables.map((name) => {
  const rows = sourceTables[name] ?? [];
  if (!Array.isArray(rows)) throw new Error(`Table ${name} must be a JSON array.`);
  return [name, rows.map((row) => ({ ...row }))];
}));

if (tables.users.some((user) => user.is_demo !== true)) {
  throw new Error('Refusing to convert user records unless every account is explicitly marked is_demo: true.');
}

const secretKeys = new Set(['password', 'password_hash', 'remember_token', 'api_token', 'access_token', 'refresh_token', 'secret']);
const personalKeys = new Set(['email', 'nik', 'phone', 'birth_date', 'date_of_birth', 'address']);
function removeSecrets(value) {
  if (Array.isArray(value)) return value.map(removeSecrets);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value)
    .filter(([key]) => !secretKeys.has(key.toLowerCase()) && !personalKeys.has(key.toLowerCase()))
    .map(([key, child]) => [key, removeSecrets(child)]));
}

for (const table of manifest.tables) {
  tables[table] = removeSecrets(tables[table]);
  const ids = new Set();
  for (const row of tables[table]) {
    if (row.id === undefined || row.id === null) throw new Error(`Table ${table} contains a row without an id.`);
    if (ids.has(String(row.id))) throw new Error(`Table ${table} contains duplicate id ${row.id}.`);
    ids.add(String(row.id));
  }
}

for (const user of tables.users) {
  user.name = 'Demo account';
  user.email = `user-${String(user.id).replace(/[^a-zA-Z0-9-]/g, '-') }@example.invalid`;
  user.is_active = true;
}
for (const profile of tables.user_profiles) {
  delete profile.nik;
  delete profile.phone;
  delete profile.birth_date;
  delete profile.date_of_birth;
  delete profile.address;
}

const seed = {
  schemaVersion: manifest.schemaVersion,
  seedVersion: `converted-${new Date().toISOString().slice(0, 10)}`,
  generatedAt: new Date().toISOString(),
  sourceName: basename(input),
  tables
};
await writeFile(resolve(output, 'seed.json'), `${JSON.stringify(seed, null, 2)}\n`);
for (const table of manifest.tables) {
  await writeFile(resolve(output, `${table}.json`), `${JSON.stringify(tables[table], null, 2)}\n`);
}
await writeFile(manifestPath, `${JSON.stringify({ ...manifest, seedVersion: seed.seedVersion }, null, 2)}\n`);
console.log(`Converted ${manifest.tables.length} JSON tables to ${output}; secrets removed and demo user identity fields sanitized.`);
