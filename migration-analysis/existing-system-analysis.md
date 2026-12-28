# Existing-system analysis — CPNS CAT 2026

## Scope and evidence

The read-only source is `../../Laravel`. It is a Laravel/PHP server-rendered application using Blade, MySQL migrations, Laravel auth/session/middleware, Vite/Tailwind, and server-side services. The target is this `React/` directory, a static JavaScript SPA. No source files, environment files, or credentials were copied or edited.

| Inventory | Evidence |
|---|---|
| 64 effective web routes | `../../.github/modernize/rearchitecture/artifacts/t3-pm-routes.md` reports `php artisan route:list --except-vendor --json`; `routes/web.php` and its role groups were inspected. |
| 17 HTTP controllers | `app/Http/Controllers/` |
| 37 Eloquent models | `app/Models/` |
| 10 business service classes | `app/Services/` |
| 13 migration files; 47 declared tables | `database/migrations/` (7 Laravel runtime tables and 40 application/domain tables, including `users`) |
| 39 Blade templates | `resources/views/` (layouts, shared components, and landing/auth/participant/exam/results/learning/reviewer/admin pages) |
| 10 PHPUnit files; 23 named test methods | `tests/Feature/` and `tests/Unit/` |
| No `routes/api.php` | `routes/` contains `web.php` and `console.php`; business actions are web form requests or small web JSON responses. |
| No SQL dump or production database export identified | Only migrations, factories, and seeders are available as data evidence. Seed content is demonstration material, not a production-data migration. |

## Existing user journeys

1. **Guest/authentication** — independent CPNS CAT landing page, participant registration, login/logout, role redirect, and validation/throttling.
2. **Participant** — profile/category/accessibility settings; dashboard; study bank; exam preparation, timed attempt, answers/bookmarks, finish/timeout, result, and history.
3. **Smart Learning** — material discovery/detail; keyword/comparison/flashcard/quick-memo/difficult modes; bookmarks, mastery, spaced repetition, history, and AI explanation drafts.
4. **Reviewer** — status-filtered question queue and approve/reject/request-revision decisions.
5. **Administrator** — dashboard/reports/audit events; users and roles; question bank CRUD/import/export/AI draft; learning content CRUD/publish/AI draft approval; passing-grade configuration and schedules.

The feature and route inventories in `../../.github/modernize/rearchitecture/artifacts/t3-pm-spec.md` and `../../.github/modernize/rearchitecture/artifacts/t3-pm-routes.md` are the authoritative detailed source maps for all 16 functional requirements and 64 effective routes.

## Business rules observed

- Exam configuration uses 30 TWK, 35 TIU, and 45 TKP items (110 total), a 100-minute default and 130 minutes for the netra accessibility category.
- TWK/TIU award 5 points for a correct answer; TKP choices carry ranked 1–5 weights. Scoring snapshots choices at attempt start, calculates subcategory detail, and is immutable after completion.
- An active attempt resumes; the timer is based on persisted start/expiry timestamps; expiry finalizes the attempt. Study/learning pages redirect an active participant back to the exam.
- Passing thresholds vary by category and may include per-component and cumulative minimums; meeting a threshold is not a guarantee of final selection.
- Question lifecycle is draft → review → published/rejected (revision requests return to draft). New admin content selected as published first enters review.
- Learning outcomes update mastery and review intervals `[0, 1, 3, 7, 14, 30]` days. The source AI learning service can create a fallback draft; question AI reports unavailable when no provider is configured.
- Authorization is based on active account plus role. Admin is also accepted by participant and reviewer route groups.

## Source UI and assets

The source UI is Indonesian-language, mobile-aware Tailwind, with a dark slate header, blue primary actions, neutral cards/tables, role-aware navigation, and explicit “independent simulator / not official BKN” wording. `resources/css/app.css` imports Tailwind and uses Instrument Sans. There are bundled Instrument Sans font files under `public/build/assets/`; the `public/favicon.ico` discovered in this workspace is zero bytes. Generated Laravel JS/CSS bundles are not reusable application assets and are intentionally excluded. The target only reuses original font assets; no external image/font URLs are introduced.

## Constraints and initial gaps

- Runtime must not depend on PHP, Laravel, MySQL, API routes, Docker, credentials, or external secrets.
- LocalStorage is the only writable database; browser role checks are user-editable simulation state.
- The source test suite is a behavioral reference, not directly runnable against React. Its critical journeys are rewritten as JavaScript tests.
- Full legacy content (including the generated question bank) is not treated as canonical public data. Target demo data is synthetic and clearly labeled.

## Upstream Artifacts Consumed

- `../../.github/modernize/rearchitecture/artifacts/t1-teamlead.md` — canonical source/target paths and Laravel immutability.
- `../../.github/modernize/rearchitecture/artifacts/t3-pm.md`, `t3-pm-spec.md`, `t3-pm-routes.md`, `t3-pm-checklist.md` — feature scope, 64 effective route inventory, and edge cases.
- `../../.github/modernize/rearchitecture/clarification.md` — static browser-only constraints, target stack, accessibility, and persistence.
- `../../.github/modernize/rearchitecture/artifacts/t10-devops.md` — Node/npm environment evidence.
- `../../migrasi-aplikasi.md` — authoritative migration instructions.

## Evidence Mapping

- `../../.github/modernize/rearchitecture/artifacts/t3-pm-spec.md#Scope-Baseline` → inventory counts and roles above.
- `../../.github/modernize/rearchitecture/artifacts/t3-pm-spec.md#Requirements` → observed business journeys and rules above.
- `../../.github/modernize/rearchitecture/artifacts/t3-pm-routes.md#Access-Groups` and `#Route-Inventory` → route count, role model, and no separate API contract.
- `../../.github/modernize/rearchitecture/artifacts/t10-devops.md#Target-Environment-Preparation` → Node.js/npm readiness; empty target at task start.
- `../../migrasi-aplikasi.md#Narrowing` → no backend/database service, no secret exposure, no Laravel edits.
