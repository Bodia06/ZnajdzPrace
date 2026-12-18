# ZnajdzPrace — Client

Web client for **ZnajdzPrace**, a job board that connects candidates and employers. Candidates search and filter offers, build and analyse their CV, apply, and chat with employers. Employers publish offers, review incoming applications, and talk to candidates in real time.

## Features

**For everyone**

- Offer search with filters (location, salary, level, work mode…), sorting, pagination, and URL-synced state
- City autocomplete and geolocation via public geocoding services
- Offer details page with company profile, map, similar offers, and live refresh
- Registration and login (modal via intercepted routes, plus standalone pages), account settings
- Real-time messaging between employers and candidates (Server-Sent Events, unread badge)

**Candidates**

- CV generator: multi-step form, three templates, live preview, PDF export (`@react-pdf/renderer`), local draft saving
- AI CV analysis with score, strengths, and improvement tips
- AI match for a specific offer
- Favorites and application history

**Employers**

- Create, edit, and manage offers
- Received applications (list and board views) with status management
- Company profile and logo

## Tech stack

| Area       | Technology                                   |
| ---------- | -------------------------------------------- |
| Framework  | Next.js 16 (App Router), React 19            |
| Compiler   | React Compiler (`babel-plugin-react-compiler`) |
| Styling    | Tailwind CSS v4 (Turbopack loader)           |
| State      | Redux Toolkit, React Redux                   |
| Validation | Zod                                          |
| PDF        | `@react-pdf/renderer`                        |
| Tooling    | ESLint 9, Prettier + Tailwind plugin         |

## Requirements

- Node.js 20.9 or newer
- npm
- A running ZnajdzPrace backend API (default `http://localhost:4000`)

## Getting started

```bash
cd client
npm install
npm run dev     # http://localhost:3000
```

Create a `.env.local` file if you need to override any defaults (see [Environment variables](#environment-variables)). In development no variables are required.

## Scripts

| Command                | Description                      |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Development server               |
| `npm run build`        | Production build                 |
| `npm start`            | Run the production build         |
| `npm run lint`         | ESLint                           |
| `npm run format`       | Format the codebase with Prettier |
| `npm run format:check` | Check formatting without changes |

## Environment variables

All variables are read and validated in [src/config/env.js](src/config/env.js). Every value must be an HTTP(S) URL; invalid values fail fast at startup.

| Variable                            | Required      | Purpose                                              |
| ----------------------------------- | ------------- | ---------------------------------------------------- |
| `NEXT_PUBLIC_API_URL`               | in production | Backend API (default `http://localhost:4000` in dev) |
| `NEXT_PUBLIC_GEOCODING_SEARCH_URL`  | no            | City search (default Open-Meteo)                     |
| `NEXT_PUBLIC_GEOCODING_REVERSE_URL` | no            | City by coordinates (default Nominatim)              |
| `NEXT_PUBLIC_MAPS_EMBED_URL`        | no            | Map embedded on the offer page (default Google Maps) |
| `NEXT_PUBLIC_MAPS_SEARCH_URL`       | no            | "Open in maps" link (default Google Maps)            |

## Architecture

### API proxy and sessions

The browser never calls the backend directly for authenticated data. Route handlers in `src/app/api/*` (auth, account, offers, favorites, applications, conversations, companies, CV analysis) forward requests to the backend through [src/lib/apiProxy.js](src/lib/apiProxy.js), which:

- passes only the whitelisted request and response headers,
- maps the session cookie between its secure form (`__Host-session`, HTTPS) and a local form (`session`, plain HTTP in dev),
- rejects path traversal segments and returns `502` if the backend is unreachable.

### Route protection

[src/proxy.js](src/proxy.js) is the Next.js proxy (middleware) that guards private pages. It validates the session against the backend and redirects to login when there is none, or to the home page when the role does not match.

| Route                                                    | Access   |
| -------------------------------------------------------- | -------- |
| `/analysis-cv`, `/favorites`, `/my-applications`         | Candidate |
| `/applications`, `/offers/mine`, `/offers/new`, `/offers/:id/edit` | Employer |
| `/messages`, `/messages/:id`, `/settings`                | Any signed-in user |

When adding a protected page, add its pattern to `ACCESS` and its path to `config.matcher`.

### Modals

Login and registration open as modals through a parallel slot (`@modal`) with intercepted routes, and fall back to full pages on direct navigation.

## Project structure

```
src/
├── app/                        # routes (page.js), layouts, global styles
│   ├── @modal/                 # parallel slot: modal windows (intercepted routes)
│   ├── api/                    # route handlers proxying the backend
│   └── offers, messages, generator, analysis-cv, settings, … 
├── components/
│   ├── ui/                     # shared components (Button, Logo, Collapse, Pagination…)
│   │   ├── icons/              # SVG icons
│   │   └── motion/             # Reveal, Tilt, Parallax
│   ├── layout/                 # Header (menus, nav, badges) and Footer
│   ├── providers/              # StoreProvider, FavoritesSync, ConversationsProvider
│   └── features/               # feature modules (home, offers, offer-details, offer-create,
│                               #   auth, generator, cv-analysis, messages, settings, …)
├── hooks/                      # hooks grouped by purpose; entry point: import { useX } from '@/hooks'
├── lib/                        # pure logic without React or I/O (cv, filters, url, format, pdf…)
├── services/
│   ├── api/                    # backend requests (client, auth, offers, conversations, events…)
│   └── sources/                # external services, localStorage, API → view-model adapters
├── store/                      # Redux Toolkit (slices for offers, favorites, auth)
├── utils/validation/           # Zod schemas and validate()
├── config/                     # env.js (environment), site.js (site meta); import from '@/config'
└── constants/                  # constants and texts; import from '@/constants'
public/images/                  # static images
```

Path alias: `@/*` → `src/*`.

## Conventions

- A page section is a folder with an `index.jsx` (composition) and the components of that section. A page with a single section has no extra nesting level.
- One component per file. Components that share logic and differ only in text or styles go into one subfolder.
- A component used by several sections goes into the section's `shared/` folder or into `ui/`. `ui/` holds only truly shared components.
- Texts, links, ids, and magic values (timeouts, limits, media queries, statuses) live in `constants/`. Do not hardcode them in components or hooks.
- State and effects go into `hooks/`. Pure functions (validation, formatting, data building) go into `lib/`. Anything that touches the network or browser storage goes into `services/`.
- A hook used by one feature lives in `hooks/<feature>/`. Shared hooks go into `hooks/common/` or `hooks/effects/`.

### Adding a page

1. Create `src/app/<route>/page.js` (standard App Router routing).
2. Build the page from components in `src/components/features/<feature>/`.
3. If the page is private, register it in [src/proxy.js](src/proxy.js).

## Code style

Prettier with the Tailwind plugin (class ordering) and ESLint with `eslint-config-next`.

```bash
npm run format
npm run lint
```
