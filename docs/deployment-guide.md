# GitHub Pages deployment guide

## Prerequisites

1. Create/push the project to a GitHub repository; include this React app at the repository root.
2. In **Settings → Pages → Build and deployment**, select **GitHub Actions**.
3. Ensure Actions are allowed and the workflow can write `pages` and request `id-token`.
4. Push to `main` or run **Actions → Deploy static SPA → Run workflow**.

The workflow at `../../.github/workflows/deploy.yml` runs `npm ci`, lint, tests, and the production build before uploading `dist/` and deploying it. This workspace has no Git repository/remote, so the workflow cannot be executed or deployment verified here.

## Base paths

- User/organization site `owner.github.io`: base `/`.
- Project site `owner/repository`: base `/<repository>/` (computed by the workflow).
- Custom domain: set repository Actions variable `VITE_BASE_PATH` to `/`; add the domain in GitHub Pages settings and commit an appropriate `CNAME` file only when a domain is provided.
- Local default: `/`; override using `VITE_BASE_PATH` in the environment. `.env.example` contains placeholders only.

React Router uses `HashRouter`, so a route is served as `https://owner.github.io/repository/#/participant/dashboard`; refresh does not require rewrite rules.

## Troubleshooting

- **Static assets or JSON return 404:** confirm the workflow base path corresponds to the repository name; check that the deployed artifact is `dist/` and references use Vite's `BASE_URL`.
- **Route opens blank on refresh:** preserve the `#` in the URL and confirm `HashRouter` is used.
- **Workflow cannot deploy:** check Pages is enabled with Actions as source and the workflow has Pages write + OIDC permissions; inspect the failed Actions job log.
- **No deployment job appears:** confirm the branch is `main` or trigger `workflow_dispatch`.
