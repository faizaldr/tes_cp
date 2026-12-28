# Database mapping — Laravel/MySQL to JSON + browser storage

## Source schema inventory

Thirteen Laravel migration files declare 47 tables: seven Laravel runtime/infrastructure tables are not needed by a static client (`password_reset_tokens`, `sessions`, `cache`, `cache_locks`, `jobs`, `job_batches`, `failed_jobs`); the remaining 40 tables include the `users` domain record and product data. Server-only password/session concerns are excluded.

### Source table families and target representation

| Source family (tables) | Target table/collection behavior |
|---|---|
| Accounts/access: `users`, `roles`, `permissions`, `permission_role`, `user_profiles` | Seeded dummy users and roles; permissions are presentation hints only. Profile fields remain on `user_profiles`. Password hashes, reset tokens, server sessions, IP address, and user-agent values are excluded. |
| Exam rules: `exam_configurations`, `exam_categories` | JSON seed and editable admin settings; each attempt copies a configuration/category snapshot. |
| Question bank: `question_categories`, `questions`, `question_options`, `question_media`, `question_reviews` | JSON arrays with question/options grouped by ids; review decisions update local status and add an audit event. Optional media is represented by safe local asset paths only. |
| Exam operation: `exam_schedules`, `exam_sessions`, `exam_attempts`, `exam_attempt_questions`, `exam_answers`, `exam_bookmarks`, `exam_results`, `exam_result_details`, `audit_logs` | Local records with the same logical ids/foreign-key fields. Attempts store a question/option snapshot, answer, bookmark, expiry, and result. Audit entries omit IP/user-agent. |
| Learning content: `learning_categories`, `learning_topics`, `legal_references`, `learning_materials`, `learning_keywords`, `memory_techniques`, `learning_examples`, `learning_comparisons`, `learning_questions`, `learning_question_options`, `learning_flashcards`, `learning_material_question`, `learning_material_relations` | Small, synthetic demo seed arrays retain keys and relation ids. Source official texts are not fabricated; demo legal content is marked illustrative. |
| Learning tracking: `learning_progress`, `learning_reviews`, `learning_sessions`, `learning_bookmarks`, `learning_content_versions`, `ai_learning_generations` | Browser-owned progress/bookmarks/history and draft state. Generated AI content is explicitly a local illustrative draft, not model output. |

## Relationship mapping

- `users` 1:1 `user_profiles`; `roles` ↔ `permissions` through `permission_role`.
- `exam_configurations` 1:N `exam_categories`, `exam_schedules`; schedules 1:N `exam_sessions`.
- `questions` 1:N `question_options`, `question_media`, `question_reviews`; categories self-reference for main/subcategory.
- `users` 1:N `exam_attempts`; an attempt belongs to optional session and has 1:N snapshot questions, answers, and bookmarks; one attempt has at most one result; result 1:N subcategory details.
- `learning_categories` 1:N topics/materials; a material optionally belongs to topic/legal reference and 1:N keywords, memory aids, examples, flashcards, questions, versions, reviews, and AI drafts.
- Learning content has many-to-many links through `learning_material_question` and directed `learning_material_relations`; progress/bookmarks/sessions are user-material relations.

Target JSON preserves scalar types, ids, foreign-key fields, nullable fields, timestamps, status, and logical relation keys, but LocalStorage does not enforce relational integrity or concurrent transactions. App services validate import shape, duplicate ids, and key relationships before replacing the current dataset.

## Physical seed layout

`public/database/seed.json` is the versioned bootstrap bundle consumed by the application. The generation script also writes table-named JSON partitions (`users.json`, `roles.json`, `permissions.json`, and matching names for the migrated product collections) plus `manifest.json`. Only safe fictional demo records are included; all backend-only infrastructure arrays remain empty. There is no MySQL dump, so no attempt is made to claim production-data migration.

## Storage contract

- Database key: `cpns-cat-2026:database:v1`; session key is separately namespaced and stored in SessionStorage.
- Seed initializes a missing database only. A refresh never overwrites browser edits.
- Reset changes only this application's key, then reinitializes from the current seed bundle.
- Export is a JSON download containing schema version, export timestamp, and all supported tables.
- Import validates the version, required collection names, unique ids, and critical foreign keys before a single write.
- Generated identifiers use `crypto.randomUUID()` with a UUID-like fallback.

## Upstream Artifacts Consumed

- `../../.github/modernize/rearchitecture/artifacts/t3-pm-spec.md#Key-Entities` — source entities and target behaviors.
- `../../.github/modernize/rearchitecture/artifacts/t1-teamlead.md` — static SPA, no source modification.
- `../../.github/modernize/rearchitecture/clarification.md#Backend` — JSON seed, versioned LocalStorage, import/export/reset, simulated auth.
- `../../migrasi-aplikasi.md#Strategi-penyimpanan-data` — required storage rules.

## Evidence Mapping

- Laravel migrations under `../../Laravel/database/migrations/` → table families and relationship map.
- Laravel model relationship declarations under `../../Laravel/app/Models/` → logical foreign-key links above.
- Laravel seeders under `../../Laravel/database/seeders/` → safe demonstration concepts; no production DB dump found.
- `t3-pm-spec.md#Key-Entities` → target record families.
