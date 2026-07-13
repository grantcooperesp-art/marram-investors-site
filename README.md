# Marram Investors website

Astro-built static site for Marram Investors, deployed to Cloudflare Pages via GitHub Actions.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Deploy

Pushes to `main` trigger automatic deployment to Cloudflare Pages via GitHub Actions.

The first push creates the Cloudflare Pages project. Subsequent pushes update it.

### Required GitHub secrets

- `CLOUDFLARE_API_TOKEN` — Cloudflare API token with Pages: Edit permission
- `CLOUDFLARE_ACCOUNT_ID` — 32-char hex from dash.cloudflare.com

## Structure

- `src/pages/index.astro` — single home page
- `src/components/` — one Astro component per site section
- `src/layouts/Base.astro` — HTML shell, head, fonts
- `src/styles/global.css` — design tokens, base styles
- `public/admin/` — Decap CMS (content editing UI)
