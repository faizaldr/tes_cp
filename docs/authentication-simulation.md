# Authentication simulation

## Demo flow

Seeded accounts:

| Email | Role |
|---|---|
| `peserta@cat.local` | Participant |
| `reviewer@cat.local` | Reviewer |
| `admin@cat.local` | Administrator |

Any non-empty value passes the password form. The app looks up an active local user, stores only the user id and four-hour expiry in SessionStorage, and discards the entered text. Registration creates a local participant profile without persisting the entered password. Logout removes only the app's session key.

## Important security boundary

This is not authentication. Accounts and roles are public JSON, SessionStorage/LocalStorage can be edited in DevTools, and the SPA cannot protect a route or record from a determined user. There is no password hash, password verification/reset, rate limiting, trusted identity, CSRF protection, server authorization, or secure session invalidation. Do not use real identity data or production credentials. Replace with server-side identity and policy enforcement before deployment for real users.
