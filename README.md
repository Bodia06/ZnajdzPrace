# ZnajdzPrace

A job board that connects candidates and employers. Candidates search offers, build and analyse their CV with AI, apply, and chat with employers. Employers publish offers, review applications, and talk to candidates in real time.

The repository is a monorepo with two independent applications:

| Folder              | Description                                            | Stack                                          |
| ------------------- | ------------------------------------------------------ | ---------------------------------------------- |
| [client](client)    | Web application (UI, server-side rendering, API proxy) | Next.js 16, React 19, Tailwind CSS v4, Redux Toolkit |
| [server](server)    | REST API, WebSocket and SSE                            | Node.js 24, Hono, PostgreSQL, Drizzle ORM, S3  |

Each folder has its own README with details: [client/README.md](client/README.md), [server/README.md](server/README.md).

## Features

**Candidates**

- Offer search with filters, sorting, and pagination
- CV generator with live preview, three templates, and PDF export
- AI CV analysis and AI match for a specific offer
- Applications with CV upload, application history, favorites

**Employers**

- Create, edit, and manage offers
- Received applications with status management (list and board views)
- Company profile and logo

**Everyone**

- Registration and login with roles (`candidate`, `employer`)
- Real-time messaging between employers and candidates
- Account settings

## Architecture

```
┌──────────┐   HTTP    ┌────────────────────┐   HTTP / cookies   ┌────────────────┐
│ Browser  │ ────────► │ Next.js client     │ ─────────────────► │ Hono API       │
│          │ ◄──────── │ (pages + /api/*    │ ◄───────────────── │ (REST, SSE)    │
│          │           │  proxy, route      │                    └───────┬────────┘
│          │           │  protection)       │                            │
│          │ ── WebSocket (chat) ───────────────────────────────────────►│
└──────────┘                                                    ┌────────┴────────┐
                                                                │                 │
                                                          PostgreSQL        S3 storage
                                                                              + OpenRouter (AI)
```

- The client proxies authenticated requests through its own `/api/*` route handlers, so session cookies stay first-party.
- Private pages are guarded in the client by checking the session against the API.
- The server owns all data: PostgreSQL for records, an S3-compatible bucket for logos and CV files, OpenRouter for AI analysis.

## Quick start

Requirements: Node.js 24.11+, npm, Docker.

```bash
# 0. Infrastructure: PostgreSQL + SeaweedFS S3 (from the repository root)
#    create server/.env first (see below), it supplies the POSTGRES_* variables
docker compose --env-file server/.env up -d

# 1. API
cd server
npm install
npm run db:migrate
npm run dev            # API on http://localhost:4000

# 2. Client (in another terminal)
cd client
npm install
npm run dev            # App on http://localhost:3000
```

Then open <http://localhost:3000>. API documentation is available at <http://localhost:4000/docs>.

Minimum `server/.env`:

```dotenv
POSTGRES_USER=znajdz
POSTGRES_PASSWORD=change-me
POSTGRES_DB=znajdzprace
DATABASE_URL=postgres://znajdz:change-me@localhost:5432/znajdzprace
JWT_SECRET=<64 hex characters>
CLIENT_ORIGIN=http://localhost:3000
S3_ENDPOINT=http://localhost:8333
S3_BUCKET=znajdzprace
S3_ACCESS_KEY=znajdz-dev-access
S3_SECRET_KEY=znajdz-dev-secret
```

Generate `JWT_SECRET` with:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

The client needs no variables in development; in production set `NEXT_PUBLIC_API_URL` to the API address. `OPENROUTER_API_KEY` in the server `.env` enables AI features.

## Repository structure

```
znajdz/
├── client/                # Next.js web application
├── server/                # Hono API, database schema, migrations
├── docker/seaweedfs/      # S3 credentials for the local SeaweedFS (dev only)
└── docker-compose.yml     # Local infrastructure: PostgreSQL + SeaweedFS (S3)
```

## Development

| Task                | Client                  | Server                  |
| ------------------- | ----------------------- | ----------------------- |
| Run in development  | `npm run dev`           | `npm run dev`           |
| Lint                | `npm run lint`          | `npm run lint`          |
| Format / type-check | `npm run format`        | `npm run typecheck`     |
| Production build    | `npm run build`         | `npm run build`         |

Database changes: edit `server/src/db/schema.ts`, then `npm run db:generate` and `npm run db:migrate`.

## Deployment

1. Provision PostgreSQL and an S3-compatible bucket.
2. Deploy the server: `npm ci && npm run build && npm run db:migrate && npm start`, with all required variables set.
3. Deploy the client with `NEXT_PUBLIC_API_URL` pointing to the server, then `npm ci && npm run build && npm start`.
4. Set the server `CLIENT_ORIGIN` to the public client origin and serve both over HTTPS.

## Documentation

- [Client README](client/README.md): structure, conventions, environment variables, route protection
- [Server README](server/README.md): configuration, API overview, database, security notes
- Swagger UI at `/docs` on the running server
