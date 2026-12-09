# College AI Literacy Hub — nursing study guide

This repository contains the **AI Study Guide for Nursing Students** application. It was imported from the nursing app's Manus checkpoint `ceef6491` into the previously empty `gziegler-svg/College-AI-Literacy-Hub` GitHub repository. It does not contain a separate College AI Literacy Hub website.

The guide teaches ethical AI study habits through Foundation Building and Training Your Brain. It includes the Study Path Navigator, an AI tools directory, a prompt library, conversation examples, downloadable guides, student testimonial submissions, and owner-only testimonial deletion at `/admin/testimonials`.

## Run the application

Use Node.js 22 or newer and pnpm 10.4.1, as declared in `package.json`. Keep `pnpm-lock.yaml` and the `patches/` directory together.

```bash
corepack enable
corepack prepare pnpm@10.4.1 --activate
pnpm install --frozen-lockfile
cp .env.example .env
# Fill .env with your deployment's configuration; never commit real credentials.
pnpm dev
```

The development server starts on port 3000 by default. Set `PORT` to choose a different port.

```bash
pnpm check
pnpm build
pnpm start
```

`pnpm build` creates the frontend in `dist/public` and the Express server in `dist/index.js`. The project uses React 19, TypeScript, Vite, Tailwind CSS, Express, tRPC, and Drizzle with MySQL-compatible storage.

## Database, authentication, and services

Most study content comes from `content-data.json`. Testimonial submissions and deletion need a configured MySQL-compatible database. Drizzle schema and migration files are included in `drizzle/`; deploy them only to the intended database after reviewing the migrations. Database contents and internal query logs were not exported.

Manus supplies the original deployment's OAuth, session, and forge-service configuration. The copied source does not transfer these credentials or establish equivalent services on another host. Configure the values listed in `.env.example` through the deployment's secret manager. Only public frontend configuration belongs in `VITE_` variables.

Owner-only testimonial access checks the authenticated user's `openId` against `OWNER_OPEN_ID`. New submissions call Manus's `notifyOwner` service. This channel targets the Manus project owner; the source does not configure or prove delivery to a specific email address. Its notification text also contains an old temporary preview URL that should be updated before a new deployment.

## Test safety and import validation

**Do not run `pnpm test` against a live or shared database.** Existing testimonial integration tests call the actual database and notification service. The admin suite deletes every row in the testimonials table during setup and cleanup. Configure a disposable test database and test-only services, or isolate/mock the tests before running them.

During source validation on December 9, 2026, `pnpm check` and `pnpm build` passed. The existing suite passed 7 of 8 tests. The owner list test expected one testimonial and received two; concurrent suites sharing the database can cause this failure. The tests were not rerun after their destructive database behavior was identified. No application logic was changed as part of the import.

## Repository import versus website hosting

This upload stores the source on GitHub. It does not publish a new site, change DNS, migrate live testimonials, or mount the app at `collegeailiteracyhub.com/nursing`.

GitHub Pages alone cannot run this application's Express server, tRPC API, authentication, or database features. Deploy the full app to a Node-capable host, or integrate the nursing content into the actual hub site's project. Serving a separate app under a `/nursing` path requires deployment routing and adjustments to root-relative frontend routes, static asset paths, and API/auth endpoints.

## Included files

Application code is in `client/`, `server/`, and `shared/`. The six PDF study resources are in `client/public/`. `generate_pdfs.py` is the optional ReportLab resource-generation script. Build configuration, the lockfile, the Wouter patch, content files, and database migrations are included.

Credentials, environment files, internal `.manus` database-query logs, `node_modules`, generated build outputs, and the original Git history were excluded from the import. The original Manus project and its remote remain unchanged.
