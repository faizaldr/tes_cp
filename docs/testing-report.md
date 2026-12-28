# Testing report

**Target:** `React/` static SPA  
**Runtime:** Node.js 22.15.0; npm 11.3.0

## Results

The test suite covers versioned seed initialization, local CRUD/search/filter/page, import validation, namespaced reset, demo-session expiry, registration, timed attempt composition, accessibility duration, answer persistence, scoring, the public landing page, demo login, and blocking study navigation during an active attempt.

| Command | Result |
|---|---|
| `npm ci` | PASS, exit 0; 290 packages installed, 297 audited, 0 vulnerabilities |
| `npm run lint` | PASS, exit 0 |
| `npm test` | PASS, exit 0; 4 test files, 14 tests passed, 0 failed |
| `npm run validate:seed` | PASS, exit 0; schema v1, 47 tables, 110 questions, no password fields |
| `npm run build` | PASS, exit 0; Vite 8.4.6; static `dist/` produced with separate chart chunk |
| `npm audit` | PASS, exit 0; 0 vulnerabilities after updating Zod to 4.6.7 |
| Production preview HTTP smoke | PASS; `/`, `/database/seed.json`, emitted JS and CSS all returned HTTP 200; seed had 47 tables |
| Converter smoke | PASS; schema-v1 synthetic bundle converted, validated, then canonical seed regenerated |

The Laravel PHPUnit suite was analyzed as source behavior evidence (10 files, 23 named test methods); it was not run against the static target. GitHub Pages Actions and a live deployment were not run because no repository remote/Pages configuration is available. The final frozen install emitted upstream package deprecation warnings for `whatwg-encoding` and ESLint 9, but npm reported no security advisories.
