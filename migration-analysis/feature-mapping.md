# Feature mapping — Laravel journeys to static SPA

## Feature parity matrix

| Req | Source capability | Static target design | Status at analysis |
|---|---|---|---|
| REQ-001 | Public landing, login, participant registration, validation, inactive/invalid account feedback | React public pages; dummy local users; Zod/RHF forms; no server throttling/password verification | Planned |
| REQ-002 | Logout, role dashboard routing, authenticated/role middleware | SessionStorage auth simulation, role-aware `HashRouter` guards and navigation | Planned |
| REQ-003 | Participant identity/profile/category/accessibility edit | Local profile editor with validation; category and netra duration affect attempts | Planned |
| REQ-004 | Participant dashboard, open sessions, attempt, recent results | Dashboard cards, open sample schedule, resume/start action and history summary | Planned |
| REQ-005 | Published question study bank, filters, answer/explanation reveal | Search/filter/paginated client table and per-question reveal | Planned |
| REQ-006 | 110-question timed exam, answer/bookmark/navigation/finish/timeout | Snapshot-backed local attempt, persistent expiry timer, question navigator, confirm/score | Planned |
| REQ-007 | Personal exam history, score, passing thresholds, weak-topic detail | Local result calculation and history/detail views; user-owned results | Planned |
| REQ-008 | Smart Learning dashboard/materials/keywords/comparisons/flashcards/memo/difficult/history | Local study hub, searchable illustrative content, topic modes | Planned |
| REQ-009 | Bookmark, mastery, spaced review, AI explanation request | Local bookmarks/progress schedule; no model/network, only clearly labeled draft placeholder | Planned |
| REQ-010 | Reviewer question queue and decisions | Reviewer role queue, status filter, approve/reject/revision updates | Planned |
| REQ-011 | Admin question CRUD/import/export/template/AI draft | Local question CRUD and JSON database import/export; AI draft notice only | Planned |
| REQ-012 | Admin learning CRUD, publish/review, AI approval | Local material editor/status toggle and synthetic draft approval | Planned |
| REQ-013 | Admin user search/filter/pagination/create/role/status | Local user management for demo records; never accepts or stores a password | Planned |
| REQ-014 | Category thresholds/duration and schedule/session state | Local configuration editor plus open/close demo schedule actions | Planned |
| REQ-015 | Admin dashboard/reports/recent audit logs | Browser-local aggregate metrics, results and audit event list | Planned |
| REQ-016 | Responsive Indonesian UI, success/error states, accessibility, independent BKN disclaimer | Responsive Tailwind system, visible status/errors and disclaimer | Planned |

Detailed scenarios and edge cases are in `../../.github/modernize/rearchitecture/artifacts/t3-pm-spec.md`. This target is a functional browser simulator, not a production system and not official BKN content.

## Features intentionally not equivalent

- Password hashing, verification, reset, throttling, server-side session invalidation, and reliable authorization are impossible in a public static bundle.
- Local edits and scores are device/browser-local; there is no shared admin/participant database or cross-device sync.
- Actual external LLM generation cannot run without an external service and secrets; AI controls produce a visibly labeled local draft/availability notice only.
- Server-mediated file storage and large-file media persistence are unavailable. Database JSON import/export is the supported portability path.
- Full 1,000-question generator corpus and source official text are not represented as a data transfer. Synthetic demo items are used; content must not be presented as an official exam bank.
- Laravel email notifications, lock-based transaction semantics, request throttling, database uniqueness constraints, audit IP/UA, and server-controlled attempt timing cannot be preserved.

## Upstream Artifacts Consumed

- `../../.github/modernize/rearchitecture/artifacts/t3-pm-spec.md` — REQ-001 through REQ-016, acceptance scenarios and edge cases.
- `../../.github/modernize/rearchitecture/artifacts/t3-pm-routes.md` — route access groups and source user journeys.
- `../../.github/modernize/rearchitecture/artifacts/constitution.md` — scope and safety principles.
- `../../.github/modernize/rearchitecture/clarification.md` — chosen target technologies, accessibility, and limitations.

## Evidence Mapping

- `t3-pm-spec.md#Requirements` → each REQ row above.
- `t3-pm-spec.md#Edge-Cases` → planned outcome and non-equivalence notes.
- `t3-pm-routes.md#Access-Groups` → role-specific page/guard mapping.
- `clarification.md#Backend` and `#Generic` → static-only behavior, labels, and no credential requirement.
