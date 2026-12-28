import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const result = spawnSync(process.execPath, [resolve(root, 'scripts/generate-seed.mjs')], { stdio: 'inherit' });
if (result.status !== 0) process.exitCode = result.status ?? 1;
else console.log('Seed JSON restored. To reset browser edits, sign in and use Data → Reset in the application.');
