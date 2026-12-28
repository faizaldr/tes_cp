# Route mapping — 64 Laravel web routes to `HashRouter`

## Mapping policy

Laravel web actions that changed state become client service actions invoked by React forms/buttons; they are not HTTP endpoints in the target. GET-style pages become hash routes. The detailed source method, URI, Laravel name, access group, behavior, and REQ for all 64 routes are maintained in `../../.github/modernize/rearchitecture/artifacts/t3-pm-routes.md`.

| Source route family (effective routes) | Static route/page mapping | Access and state action |
|---|---|---|
| Public/auth/navigation — 7 | `#/`, `#/login`, `#/register`, `#/dashboard` | Public landing; guest-only auth forms; `/dashboard` dispatches by local role; sign-out clears only this app's session. |
| Participant/profile/study — 5 | `#/participant/dashboard`, `#/participant/profile`, `#/participant/study`, `#/participant/history` | Participant and admin; profile save, study filters, personal history are local collection operations. |
| Exam/result — 9 | `#/exam/prepare`, `#/exam/:attemptId/question/:number`, `#/exam/:attemptId/confirm`, `#/results/:resultId` | Participant/admin; start/save-answer/bookmark/timer-sync/finish are service actions; attempts persist in browser storage. |
| Smart Learning — 12 | `#/smart-learning`, `#/smart-learning/materials`, `#/smart-learning/materials/:slug`, `#/smart-learning/keywords`, `#/smart-learning/comparisons`, `#/smart-learning/flashcards`, `#/smart-learning/quick-memo`, `#/smart-learning/difficult-mode`, `#/smart-learning/history` | Participant/admin; progress/bookmark/AI actions update local browser records. Active attempts block study pages. |
| Reviewer — 3 | `#/reviewer/dashboard`, `#/reviewer/questions/:questionId` | Reviewer/admin; decisions update question status and audit collection. |
| Administrator — 28 | `#/admin/dashboard`, `#/admin/users`, `#/admin/questions`, `#/admin/questions/import`, `#/admin/smart-learning`, `#/admin/config`, `#/admin/schedules`, `#/admin/reports` | Admin-only presentation guard; CRUD/import/export/config/schedule/report operations are local service actions. |

**Count reconciliation:** 7 + 5 + 9 + 12 + 3 + 28 = 64 effective Laravel routes. The 9 exam/result routes include six stateful HTTP actions represented by client callbacks. The 28 administrator routes include resource-form endpoints consolidated into seven static screens.

## Static routing and host behavior

- `HashRouter` preserves direct route entry and refresh on GitHub Pages without server rewrites.
- Vite `base` is derived from `VITE_BASE_PATH`; workflow selects `/` for `owner.github.io` and `/<repo>/` otherwise.
- JSON bootstrap data, bundled fonts, CSS, JS, and favicon are referenced through Vite's base-aware public paths.
- Unknown routes render a local not-found page; anonymous protected-route requests go to login with a safe return destination; wrong-role requests see an access-denied notice with a dashboard link.

## Upstream Artifacts Consumed

- `../../.github/modernize/rearchitecture/artifacts/t3-pm-routes.md` — the 64-route source inventory.
- `../../.github/modernize/rearchitecture/artifacts/t3-pm-spec.md` — route journeys and authorization expectations.
- `../../.github/modernize/rearchitecture/clarification.md#Frontend` — HashRouter requirement.
- `../../migrasi-aplikasi.md#Konfigurasi-React-Router-untuk-GitHub-Pages` — static host routing rules.

## Evidence Mapping

- `t3-pm-routes.md#Route-Inventory` → source family mapping and route count.
- `t3-pm-routes.md#Access-Route-Count-Notes` → role guards and action-vs-page distinction.
- `clarification.md#Frontend` → HashRouter client routes.
- `migrasi-aplikasi.md#Konfigurasi-React-Router` → deploy-safe routing/asset path.
