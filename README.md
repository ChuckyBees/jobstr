# oneclick-apply

Monorepo for the `oneclick-apply` project. This repository uses pnpm workspaces to host the browser extension, web app, API, shared packages, and tests.

## Getting started

```bash
pnpm install
pnpm --filter @oneclick-apply/tests exec playwright install --with-deps
pnpm dev
```

## Environment variables

- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` – OAuth for web app
- `EMAIL_SERVER`, `EMAIL_FROM` – Magic link provider
- `DATABASE_URL` – PostgreSQL connection for API

## Threat model (overview)

- User data stored locally by default. IndexedDB content is encrypted with AES-GCM.
- Cloud features require explicit opt-in; API uses short-lived JWT and rate limiting.
- All AI calls are funneled through the API gateway; extension holds no secrets.
- GDPR friendly: export and delete endpoints planned.

## Workspace layout

- `apps/extension` – Chrome extension (MV3)
- `apps/web` – Next.js web app
- `apps/api` – Fastify API server
- `packages/*` – shared code and configuration
- `tests` – Playwright end‑to‑end tests
- `adapters` – per-board autofill adapters

Happy hacking!
