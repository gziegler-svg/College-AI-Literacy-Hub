# College AI Literacy Hub

A public, static educational website for community college students. The main hub covers AI foundations, tool selection and prompting, academic policies and citations, and career pathways. The nursing study guide is a dedicated section at `/nursing`.

The hub was recovered from its original Manus project, checkpoint `aefb9028`, and combined with the nursing guide from checkpoint `ceef6491`. The original AI literacy self-assessment, syllabus decoder, tool filters, educational content, images, and PDF resources are retained. Testimonial submissions, notifications, and owner-only deletion have been removed for this static release.

## Development

Use Node.js 22 and pnpm 10.4.1. Keep `pnpm-lock.yaml` and the Wouter patch together.

```sh
corepack enable
corepack prepare pnpm@10.4.1 --activate
pnpm install --frozen-lockfile
pnpm check
pnpm test:static
pnpm build:pages
pnpm preview:pages
```

`pnpm dev` is the original Manus development-server command. `pnpm build:pages` is the production command for GitHub Pages. It builds only the frontend and creates physical directories for all published routes, allowing direct links and refreshes without a Node server.

The GitHub Pages build does not need a database, OAuth account, API keys, email service, or Manus hosting. Older backend/framework source and migrations are retained for provenance but are not deployed. Do not apply old migrations to a live database as part of this release.

## Site structure

The main hub routes are `/`, `/foundations`, `/toolkit`, `/policy`, and `/careers`. The nursing routes are `/nursing` and its tools, study-path, prompt-library, context-guide, foundation, training, examples, and resources pages.

The original main hub content is in `client/src/hub/`. The nursing content remains in `client/src/pages/` and `content-data.json`. `static-routes.json` lists published paths. The base-aware asset helper supports both the initial GitHub repository URL and the custom domain.

## Automatic GitHub publishing

`.github/workflows/pages.yml` validates the static code, builds the site, and deploys it when changes are pushed to `main`. In repository **Settings → Pages → Build and deployment**, select **GitHub Actions**.

The main site is `https://collegeailiteracyhub.com/`, and the nursing guide is `https://collegeailiteracyhub.com/nursing/`. The repository's default GitHub Pages URL redirects to this custom domain. GitHub's configured Pages base path is passed to Vite automatically; no hardcoded repository base is needed in the source.

## Porkbun custom domain

Keep the domain registered at Porkbun. GitHub Pages is the website host; Manus is the coding assistant. A domain transfer or a second domain purchase is not required.

The GitHub Pages custom domain is `collegeailiteracyhub.com`. Porkbun's root A records are `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`. The `www` CNAME is `gziegler-svg.github.io`. These records use a 600-second TTL. The old root hosting IP was replaced; the unrelated `nursingstudytoolkit` subdomain was left unchanged. No email records were changed.

Public DNS and HTTPS loading of both the main hub and the direct nursing route were verified after the cutover. Preserve unrelated email records and other subdomains during future DNS changes. GitHub manages the site's HTTPS certificate.

GitHub's official custom-domain guide is at https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site . Porkbun's guide is at https://kb.porkbun.com/article/64-how-to-connect-your-domain-to-github-pages . Follow the current provider instructions when making the cutover.

## Future updates

Ask Manus to change the site, review the changes, and push approved code to this repository. GitHub Actions rebuilds and publishes it. Keep secrets and private data out of this public repository; no student submissions are collected by this static release.
