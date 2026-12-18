# ZnajdzPrace — Server

REST API for **ZnajdzPrace**, a job board that connects candidates and employers. It handles authentication, job offers, applications, favorites, company profiles, AI-powered CV analysis, and real-time messaging.

## Features

- Cookie-based authentication with JWT (HS256), Argon2 password hashing, and token revocation
- Two roles, `candidate` and `employer`, enforced per route
- Job offers: public search and details, employer CRUD
- Applications with CV upload and status management
- Favorites for candidates
- Company profiles with logo upload (S3-compatible storage)
- AI CV analysis and offer match through OpenRouter, with rate limiting
- Conversations between employers and candidates: REST + WebSocket (with one-time tickets) and Server-Sent Events for change notifications
- OpenAPI specification and Swagger UI

## Tech stack

| Area       | Technology                          |
| ---------- | ----------------------------------- |
| Runtime    | Node.js 24+, TypeScript             |
| Framework  | Hono, `@hono/node-server`           |
| Database   | PostgreSQL 18, Drizzle ORM          |
| Storage    | S3-compatible (AWS SDK v3)          |
| Realtime   | `ws` (WebSocket), SSE               |
| Auth       | `hono/jwt`, `argon2`                |
| Validation | Zod, `hono-openapi`                 |
| Docs       | Swagger UI                          |
| Tooling    | ESLint, `tsx`, `drizzle-kit`        |

## Requirements

- Node.js `>=24.11.0`
- npm
- Docker (local PostgreSQL and S3 via the root `docker-compose.yml`)
- An S3-compatible bucket: SeaweedFS locally (see below), or any cloud provider
- An [OpenRouter](https://openrouter.ai) API key (only for AI features)

## Getting started

```bash
cd server
npm install
cp .env.example .env     # or create .env by hand, see below
(cd .. && docker compose --env-file server/.env up -d)  # PostgreSQL + SeaweedFS S3
npm run db:migrate       # apply migrations
npm run dev              # http://localhost:4000
```

A single `docker-compose.yml` in the repository root runs the local infrastructure. It reads `POSTGRES_*` from `server/.env`:

| Service     | Image                | Purpose                                         |
| ----------- | -------------------- | ----------------------------------------------- |
| `db`        | PostgreSQL 18        | Application database (`127.0.0.1:5432`)         |
| `seaweedfs` | SeaweedFS (S3 API)   | Local storage for logos and CV files (`:8333`)  |

The SeaweedFS access keys live in `docker/seaweedfs/s3.json` (development only, never reuse them in production).

Once running:

- API docs: <http://localhost:4000/docs>
- OpenAPI JSON: <http://localhost:4000/openapi.json>
- Health check: <http://localhost:4000/health>

The server runs `ensureBucket()` on startup and exits if the S3 bucket cannot be prepared.

## Environment variables

Variables are loaded from `.env` (the scripts use `--env-file-if-exists`). The server fails fast on invalid configuration.

| Variable               | Required | Description                                                                 |
| ---------------------- | -------- | --------------------------------------------------------------------------- |
| `DATABASE_URL`         | yes      | PostgreSQL connection URL (`postgres://` or `postgresql://`)                |
| `JWT_SECRET`           | yes      | 32 random bytes as 64 hex characters                                        |
| `S3_ENDPOINT`          | yes      | S3 endpoint URL                                                             |
| `S3_BUCKET`            | yes      | Bucket name (min 3 characters)                                              |
| `S3_ACCESS_KEY`        | yes      | S3 access key                                                               |
| `S3_SECRET_KEY`        | yes      | S3 secret key                                                               |
| `S3_REGION`            | no       | S3 region (default `us-east-1`)                                             |
| `S3_FORCE_PATH_STYLE`  | no       | `true` or `false` (default `true`, needed for SeaweedFS)                        |
| `CLIENT_ORIGIN`        | no       | Comma-separated allowed CORS origins, no path or trailing slash (default `http://localhost:3000`) |
| `PORT`                 | no       | HTTP port (default `4000`)                                                  |
| `OPENROUTER_API_KEY`   | no       | Enables AI CV analysis; without it the endpoint reports "not configured"    |
| `OPENROUTER_MODEL`     | no       | OpenRouter model (default `openrouter/free`)                                |
| `POSTGRES_USER`        | compose  | Used by the root `docker-compose.yml`                                       |
| `POSTGRES_PASSWORD`    | compose  | Used by the root `docker-compose.yml`                                       |
| `POSTGRES_DB`          | compose  | Used by the root `docker-compose.yml`                                       |
| `POSTGRES_PORT`        | no       | Host port for PostgreSQL (default `5432`, bound to `127.0.0.1`)             |

Generate a `JWT_SECRET`:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Example `.env`:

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

OPENROUTER_API_KEY=
```

## Scripts

| Command               | Description                                     |
| --------------------- | ----------------------------------------------- |
| `npm run dev`         | Development server with watch mode (`tsx`)      |
| `npm run build`       | Compile TypeScript to `dist/`                   |
| `npm start`           | Run the compiled server                         |
| `npm run typecheck`   | Type-check without emitting                     |
| `npm run lint`        | ESLint                                          |
| `npm run db:check`    | Verify the database connection                  |
| `npm run db:generate` | Generate a migration from `src/db/schema.ts`    |
| `npm run db:migrate`  | Apply migrations from `drizzle/`                |

## API overview

Full, up-to-date documentation lives in Swagger UI at `/docs`.

| Prefix           | Purpose                                              |
| ---------------- | ---------------------------------------------------- |
| `/auth`          | Registration, login, logout, session                 |
| `/account`       | Profile, email, password, account deletion           |
| `/offers`        | Public offer search and details                      |
| `/my-offers`     | Employer offer management                            |
| `/applications`  | Applying and reviewing applications                  |
| `/favorites`     | Candidate favorites                                  |
| `/companies`     | Company profiles and logos                           |
| `/conversations` | Messaging, SSE updates, WebSocket tickets            |
| `/cv-analysis`   | AI CV analysis                                       |
| `/health`        | Liveness check                                       |

Real-time messaging uses WebSocket at `/conversations/socket`. The client first obtains a one-time ticket over REST, then sends it as the first message within 5 seconds. The server uses heartbeats and a 1 KB payload limit.

## Database

PostgreSQL schema is defined with Drizzle in [src/db/schema.ts](src/db/schema.ts). Main tables: `users`, `revoked_tokens`, `offers`, `applications`, `conversations`, `messages`, `favorites`.

Workflow for schema changes:

```bash
# edit src/db/schema.ts
npm run db:generate   # creates a migration in drizzle/
npm run db:migrate    # applies it
```

Commit generated migrations together with the schema change.

## Project structure

```
src/
├── server.ts            # entry point: S3 bootstrap, HTTP server, WebSocket, graceful shutdown
├── index.ts             # Hono app: CORS, routes, docs, error handling
├── config.ts            # CORS origins
├── docs.ts              # OpenAPI + Swagger UI
├── events.ts            # in-process event bus
├── sse.ts               # Server-Sent Events helpers
├── routes/              # route modules (auth, offers, applications, …)
├── schemas/             # Zod request/response schemas
├── auth/                # JWT, sessions, passwords, origin check, role guard
├── ai/                  # OpenRouter CV analysis, offer context, rate limit
├── conversations/       # repository, presence, WebSocket server, tickets
├── storage/             # S3 client, config, logo URLs
├── uploads/             # CV file and image type validation
├── middleware/          # error handler
└── db/                  # Drizzle client, schema, config, error mapping, connection check
drizzle/                 # generated SQL migrations
```

## Security notes

- Passwords are hashed with Argon2; tokens carry `iss`, `aud`, and a unique `jti` and can be revoked.
- CORS is limited to `CLIENT_ORIGIN` with credentials enabled.
- Uploaded files are validated by actual content type, not only by extension.
- AI requests are rate limited.
- PostgreSQL in the root `docker-compose.yml` listens on `127.0.0.1` only.

## Production

```bash
npm ci
npm run build
npm run db:migrate
npm start
```

Set real values for every required variable, use HTTPS, and set `CLIENT_ORIGIN` to the deployed client origin. The client must point `NEXT_PUBLIC_API_URL` at this server.
