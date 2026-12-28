# Simulasi CAT CPNS 2026 — React/Vite

Static, JavaScript-only learning and CAT-practice SPA. Laravel source remains outside this target and is not used at runtime. The application is an independent demonstration; it is not an official BKN product or a production exam platform.

## Requirements and commands

- Node.js `>=22.12.0` and npm
- `npm ci` — reproduce dependencies from the lockfile
- `npm run dev` — local Vite server
- `npm run lint` — ESLint
- `npm test` — Vitest + React Testing Library
- `npm run build` — optimized static site in `dist/`
- `npm run preview` — preview the production build
- `npm run validate:seed` — validate generated JSON seed bundle
- `npm run db:convert -- <synthetic-database.json>` — convert a schema-v1 synthetic JSON export into static table files; refuses non-demo user records and strips credential/identity fields. Never provide `.env` or production data.

The pre-dev/pre-test/pre-build hook generates 47 table-named seed partitions and a versioned `public/database/seed.json` containing 110 synthetic example questions. `npm run db:reset` recreates these static seed files; signed-in users can reset browser changes from **Data demo**.

## Demo sign-in

Choose `peserta@cat.local`, `reviewer@cat.local`, or `admin@cat.local`. Any non-empty text in the password field completes the demo form; passwords are not stored or verified. The demo accounts and role guards are public and browser-editable.

## Data and security notice

Initial sample collections are JSON. Browser edits persist under a namespaced, versioned LocalStorage key and remain on that browser only. Use **Data demo** to import/export/reset the whole database. No password, secret, API key, or `.env` file belongs in this project. Client-side authentication and role checks are not security controls. Do not enter real NIK, personal information, production credentials, or confidential content.

See [`docs/`](./docs/README.md) for architecture, source-to-target mapping, deployment, tests, and known limitations.

## GitHub Pages

The root workflow at `../.github/workflows/deploy.yml` runs lint/tests/build and deploys `dist/` through GitHub Pages Actions when pushed to `main`. Enable **Settings → Pages → Build and deployment → GitHub Actions**. The workflow selects `/` for `owner.github.io` and `/<repository>/` for a project repository; no deployment has been run from this workspace.
