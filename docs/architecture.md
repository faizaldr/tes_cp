# Architecture

## Runtime shape

The output is a static client bundle. React renders the UI, React Router uses `HashRouter` for GitHub Pages, and Vite builds the source into `dist/`. There is no backend runtime, API server, database server, Docker service, or PHP/Laravel dependency.

## Layers

- `src/App.jsx` — page routes, shell, forms, role-aware navigation, participant/reviewer/admin screens.
- `src/services/databaseService.js` — asynchronous collection CRUD/search/filter/pagination, validation, import/export/reset.
- `src/services/storageService.js` — namespaced LocalStorage/SessionStorage access with quota feedback.
- `src/services/authService.js` — demo user selection, registration, session expiry, logout.
- `src/services/examService.js` — attempt snapshot, timer, answer/bookmark state, scoring and local results.
- `public/database/` — schema manifest, aggregate bootstrap JSON and one JSON partition per migration table.
- `scripts/` — deterministic synthetic seed generation and schema checks.
- `tests/` — Vitest service and application-flow tests.

## Data flow

On startup, the app reads `cpns-cat-2026:database:v1`. If absent, it loads the versioned static `public/database/seed.json` and persists the data. A React interaction calls the shared database service, which updates only that namespaced key; a reload reuses it. Import verifies the complete table layout, duplicate ids, and critical user/question foreign keys before replacing the browser copy. Reset deletes only the app database key and reinitializes the seed.

## Routing and hosting

All primary views use hash URLs (for example `/#/participant/dashboard`); state-changing web routes become service actions. Vite `base` uses `VITE_BASE_PATH` when set and otherwise derives a Pages project path from `GITHUB_REPOSITORY`. Public JSON and bundled font paths are base-aware. Details are in [`deployment-guide.md`](./deployment-guide.md).

## Styling and libraries

Tailwind CSS v4 is integrated through the Vite plugin. Original Instrument Sans WOFF2 assets from the Laravel public build are reused locally; the Laravel application bundles were not copied. Lucide icons, React Hook Form + Zod validation, TanStack Table, and Recharts are used where they support the UI.
