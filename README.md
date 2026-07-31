# deerngo-web

Next.js frontend scaffold for **Deerngo Bot — Viewer Relationship Management
(VRM)**. It provides the Phase 1 public scoreboard project foundation and is
ready for the PO-created sprint issues.

## Stack

- Next.js 16.2.12 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- DaisyUI 5
- Node.js 24 / Bun lockfile

## Quick start

From this directory:

```bash
bun install --frozen-lockfile
bun run lint
bun run typecheck
bun run build
bun run dev
```

The development server listens on **http://localhost:3008**. The starter page
intentionally does not call the backend yet; the scoreboard API integration is
scheduled for the Sprint 3 implementation task.

## Configuration

Copy `.env.example` to `.env.local` for local development:

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8008` | Deerngo Bot API base URL for the future scoreboard client |

For the homelab Docker network, Compose defaults this to
`http://deerngo-bot:8008`. The browser-facing value must be reachable from the
browser when client-side fetching is enabled.

## Project layout

```text
app/layout.tsx              Metadata and Deerngo theme root
app/page.tsx                Setup landing page for the frontend repository
app/globals.css             Tailwind 4 + DaisyUI 5 theme
Dockerfile                  Standalone Next.js production image
docker-compose.yml          Homelab deployment scaffold
```

## Docker

```bash
docker network inspect db-network
docker compose --env-file .env.local up -d --build
docker compose ps
curl http://localhost:3008/
docker compose down
```

The external `db-network` is shared with `deerngo-bot`; the frontend does not
create or own a database container.

## Design contract

The setup page follows the shared Deerngo style guide:

- Forest green primary (`#2D6A4F`)
- Warm amber accent (`#D4A017`)
- Deer brand mark (`🦌`)
- Responsive layout foundation
- DaisyUI theme named `deerngo`

The scoreboard components, loading/empty/error states, and API integration are
implementation work after setup.

## Repository workflow

`main` is the stable line and `develop` is the integration branch. Planned
frontend branches include:

```text
feat/sprint1-project-setup
feat/sprint3-scoreboard-ui
```

Use Conventional Commits, for example:

```text
chore(setup): scaffold scoreboard frontend
```

No GitHub remote is configured by this setup step. Add the remote and push
`main`/`develop` when the repository location has been confirmed.

## Shared specification

The source API contract, style guide, architecture, and phase plan remain in:
`F:\projects\project_spec\external_spec\deerngo_bot`.


