# Compatibility report — static React/Vite target

## Compatibility matrix

| Source capability | Compatibility | Target behavior / limitation |
|---|---|---|
| Blade templates, Tailwind UI, responsive navigation | Compatible with rewrite | JSX and responsive Tailwind styles; no Laravel view/runtime dependency. |
| Laravel web routes and redirects | Compatible with route/action mapping | `HashRouter` for pages; POST/PATCH/DELETE behavior becomes local service action; no HTTP API is created. |
| MySQL schema, Eloquent relations, generated ids/timestamps | Partially compatible | JSON objects retain ids, relation fields, timestamps/status; browser service validates selected imports but cannot provide FK constraints or transactions. |
| Login, registration, role permissions, route middleware | Demonstration only | Dummy accounts and role guards are client-manipulable; no real password verification, secure identity, server authorization, reset, or throttling. |
| Exam timer and scoring | Functional local simulation | Snapshotted questions/options, persisted start/expiry time, score and threshold calculation; browser clock/storage can be modified. |
| 100/130-minute accessibility duration | Compatible in simulation | Category and profile setting determine demo duration. |
| Import/export/reset | Partially compatible | Versioned JSON DB import/export/reset; no server-side file upload or multi-user shared data. |
| Question/material CRUD and review | Functional local simulation | Local records and workflow status transitions; edits are per-browser and replaceable. |
| AI material/question generation | Unavailable as real AI | No external API or credential. UI identifies local draft/feature unavailable; no generated text is represented as verified AI output. |
| File/media storage | Partially compatible | Small safe local assets may be referenced; browser object data is volatile/size-limited; no server upload. |
| Email, scheduled jobs, queues, cache/session tables | Not applicable | No backend runtime; no email/jobs/shared cache/session store. |
| Reports and audit trail | Local-only | Derived from this browser's demo data; IP/user-agent is intentionally omitted. |
| Public routes/metadata/assets | Compatible | Static HTML/assets, Vite base path, HashRouter; deployment is prepared, not executed. |
| Laravel PHPUnit tests | Not directly compatible | Behavior is rewritten as JavaScript unit/component tests; source tests remain historical reference. |

## Security and privacy

No `.env` file, real user records, source password hashes, API keys, or credentials were copied. Login is a prototype-only role selection/account lookup. Every user-controlled browser can inspect or modify LocalStorage, LocalStorage data is not encrypted, and a static React build cannot enforce role boundaries. Do not use the target with real personal data or production credentials.

## Deployment compatibility

HashRouter eliminates the need for server rewrites. Vite's base path must be `/` for a user/organization `*.github.io` repository and `/<repository>/` for a project repository; workflow computes the latter. Custom-domain hosting can set `VITE_BASE_PATH=/`. The workflow requires Pages to be enabled with “GitHub Actions” source and its deployment permission; no repository/remote is present in this workspace, so the workflow is not executed and no deployment is claimed.

## Known gaps / follow-up

1. Replace demo accounts with a real backend identity provider before production use.
2. Add server-backed storage, authorization, authoritative scoring/timing, audit retention, and shared reporting if multi-user use is required.
3. Integrate a vetted AI provider only through a backend secret boundary, not a browser key.
4. Obtain approved official data/content and legal review before replacing synthetic example questions/material.
5. Test the workflow in the actual GitHub repository after Pages permissions are available.

## Upstream Artifacts Consumed

- `../../.github/modernize/rearchitecture/clarification.md` — static-only scope and security limitations.
- `../../.github/modernize/rearchitecture/artifacts/t3-pm-spec.md#Edge-Cases` — source feature gaps and handling.
- `../../.github/modernize/rearchitecture/artifacts/t10-devops.md` — missing repository/remote and toolchain state.
- `../../migrasi-aplikasi.md#Narrowing` — prohibited backend/credential/deployment claims.

## Evidence Mapping

- `clarification.md#Backend` → security/storage compatibility findings.
- `t3-pm-spec.md#Requirements` and `#Edge-Cases` → route/feature gap matrix.
- `t10-devops.md#Target-Environment-Preparation` → no deployment remote/Pages verification.
- `migrasi-aplikasi.md#Expectations` → static, no-secret, deploy-readiness criteria.
