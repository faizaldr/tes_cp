# Database simulation

## Seed data

The static source of initial data is `public/database/seed.json`; `manifest.json` identifies schema version 1 and all 47 source migration tables. `scripts/generate-seed.mjs` also emits one JSON file per table. Seven Laravel infrastructure tables stay empty. Application seed data is fictional, contains no password fields, and includes 110 synthetic practice questions: 30 TWK, 35 TIU and 45 TKP.

No SQL dump or live MySQL export was discovered; the JSON is not a data migration of production records. Demo content is illustrative and not an official question bank or verified legal text.

## Persistence

- Database key: `cpns-cat-2026:database:v1`.
- Seed bundle is loaded only if the key is absent or has an unsupported schema version; refresh does not reset edits.
- `databaseService.js` exposes `getAll`, `getById`, `create`, `update`, `remove`, `search`, `filter`, `paginate`, `importDatabase`, `exportDatabase`, and `resetDatabase`.
- User profile → user and question option → question references are checked before JSON import; each table requires unique ids.
- Export downloads every table, schema version and export timestamp.
- Reset removes only this application key. Other sites' LocalStorage remains untouched.
- Session identity is kept separately in namespaced SessionStorage and expires after four hours.
- `npm run db:convert -- <synthetic-database.json>` supports schema-v1 JSON input only. It refuses user records not explicitly marked `is_demo: true`, strips credentials and personal fields, and emits the same static table files. No SQL dump converter is included because the source repository had no safe SQL export to migrate.

Browser quota, private browsing restrictions, manual DevTools edits, same-origin storage limits, and lack of concurrent writes remain relevant. This store is not shared or encrypted.
