# Migration plan — Laravel to React/Vite static SPA

## Paths and constraints

- Source reference: `../../Laravel/` (read-only).
- Target: `React/` (this directory).
- Runtime: static Vite/React JavaScript; no PHP/Laravel/API/SQL/Docker runtime.
- Browser data: versioned JSON seed + namespaced LocalStorage; auth simulation in SessionStorage.
- Hosting: GitHub Pages Actions; no deployment/commit is authorized.

## Dependency-ordered work items

| Phase | Work item | Source evidence | Target design | Validation | Status |
|---|---|---|---|---|---|
| 1 — discovery | Inventory routes, views, models, services, migrations, seeders, tests, assets | Laravel source tree and t3 artifacts | Six migration-analysis documents | Reconcile source counts and known constraints | Complete |
| 2 — target foundation | Vite/React/npm scripts, Tailwind, router, lint/test, base-path support | Empty target; t10 environment is Node 22/npm 11 | JavaScript SPA with HashRouter and static base config | Frozen `npm ci`; lint/test/build | Complete after implementation |
| 3 — data foundation | Schema version, seed data, namespaced LocalStorage, CRUD, search/filter/page, import/export/reset | 47 migration tables; no SQL dump | Browser collection service and synthetic demo JSON | Service tests; import validation and refresh persistence | Complete after implementation |
| 4 — core journeys | Login/register, role nav, profile, question study, exam/timer/scoring/result/history | Auth/exam/profile/study controllers and services; source tests | Guarded route screens and local state transitions | Vitest + browser smoke | Complete after implementation |
| 5 — secondary roles/content | Smart Learning, reviewer workflow, admin users/questions/config/schedule/report actions | Smart Learning/reviewer/admin controllers and 39 views | Local-only CRUD and visible AI limitations | Tests for role access, CRUD, progress, persistence | Complete after implementation |
| 6 — docs and deployment readiness | README/docs, GitHub Pages workflow, final build | Master prompt and static-host constraint | GitHub Actions artifact/deploy workflow | YAML/source review; build/test; no deployment | Complete after implementation |

## Explicit scope limits

- Source 1,000-question seed corpus and source official-text corpus are not claimed as ported; target contains synthetic demo content sufficient for a full 110-question flow.
- Target AI is a local illustrative draft/notice only, not a model-backed generator.
- Client-side authorization, password handling, scoring, and data are manipulable and cannot provide production security.
- `npm test` and a production build validate the target only; the Laravel PHPUnit suite remains reference evidence and is not represented as passing against the SPA.

## Contract changes

| Contract | Source value | Target value | Why required | Alternatives considered | Validation evidence | Approval |
|---|---|---|---|---|---|---|
| Runtime architecture | Laravel/PHP + MySQL + server | Browser-only static React/Vite | Explicit task and clarification | Keep Laravel/API; rejected by static-only scope | No PHP/backend imports in React; built static bundle | approved change (user request) |
| Persistence | MySQL rows/transactions | LocalStorage per browser | No server/database allowed | In-memory only; rejected because refresh persistence required | CRUD/persistence tests and import/export tests | approved change (user request) |
| Authentication | Laravel password/session/role middleware | Dummy account lookup + SessionStorage role | Static hosting cannot keep credentials safely | External auth service; excluded by user | Auth tests and UI disclaimer | approved change (user request) |
| Router | Laravel server routes | React Router `HashRouter` | GitHub Pages refresh/direct-path compatibility | Browser history fallback; unsupported by default Pages hosting | Production asset/base-path review | approved change (user request) |
| Source working tree | Full Laravel app retained | Laravel unchanged | Explicit preservation requirement | Remove legacy source; prohibited | Source git status unavailable because workspace is not a Git repository; no Laravel write commands issued | preserved |
| Package runtime floor | Laravel/PHP runtime | Node.js 22+ for development/build only; static output browser runtime | Vite build tooling | Older Node versions; incompatible with current Vite release | Build executed on Node 22.15.0 | approved change (user request) |

## Upstream Artifacts Consumed

- `../../.github/modernize/rearchitecture/artifacts/t1-teamlead.md` — source immutability and target path.
- `../../.github/modernize/rearchitecture/artifacts/t3-pm-spec.md` and `t3-pm-routes.md` — scope, tests, routes.
- `../../.github/modernize/rearchitecture/artifacts/t10-devops.md` — current Node/npm.
- `../../.github/modernize/rearchitecture/clarification.md` — target/security/deployment defaults.
- `../../migrasi-aplikasi.md` — phases and acceptance constraints.

## Evidence Mapping

- `t1-teamlead.md#Decision` → source/target paths above.
- `t3-pm-spec.md#Requirements` → phases 4–5 and core journey validation.
- `t10-devops.md#Target-Environment-Preparation` → npm/Node setup.
- `clarification.md#Backend` → LocalStorage/auth changes.
- `migrasi-aplikasi.md#Steps` → ordered migration work and output scope.
