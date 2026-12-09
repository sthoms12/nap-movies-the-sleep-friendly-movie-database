# NapMovies

**Live site:** [https://napmovies.app](https://napmovies.app)

NapMovies is a curated, static Vite + React + Cloudflare Workers archive of sleep-friendly movies ranked by the owner-approved **Nap Index** (familiarity, steady pacing, predictable sound, visual stillness, atmosphere, runtime, and rewatch comfort).

## Live guides & pages

- **Full ranked archive:** [napmovies.app](https://napmovies.app/)
- **Movies to fall asleep to:** [napmovies.app/movies-to-fall-asleep-to/](https://napmovies.app/movies-to-fall-asleep-to/)
- **Low stimulation movies for adults:** [napmovies.app/low-stimulation-movies/](https://napmovies.app/low-stimulation-movies/)
- **Comfort movies for sleep:** [napmovies.app/comfort-movies-for-sleep/](https://napmovies.app/comfort-movies-for-sleep/)
- **Cozy movies:** [napmovies.app/cozy-movies/](https://napmovies.app/cozy-movies/)
- **Relaxing movies:** [napmovies.app/relaxing-movies/](https://napmovies.app/relaxing-movies/)
- **Quiet bedtime movies:** [napmovies.app/quiet-movies-for-bedtime/](https://napmovies.app/quiet-movies-for-bedtime/)
- **Visually dark movies to fall asleep to:** [napmovies.app/visually-dark-movies-to-fall-asleep-to/](https://napmovies.app/visually-dark-movies-to-fall-asleep-to/)
- **Nap Index methodology:** [napmovies.app/criteria/](https://napmovies.app/criteria/)
- **Individual movie pages:** `https://napmovies.app/movies/<slug>/` for every film in the archive

## Stack

- Vite + React + TypeScript + Tailwind CSS
- Build-time SSR prerendering (`src/entry-server.tsx` + `scripts/generate-seo-assets.mjs`)
- Cloudflare Workers Static Assets + Markdown content negotiation (`worker/index.js`)
- Static curated catalog in `public/movies.json` (kept focused between 50 and 100 films)

## Local development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run validate-movies
npm run lint
npm run typecheck
npm run build
```

`npm run build` runs the client build, SSR bundle, static HTML + JSON-LD + Markdown mirror + `sitemap.xml` + `llms.txt` generation, CSP `_headers` generation, and full SEO/security validation across all routes.

## Automated workflows (100% free tier)

- **Production deploy (`.github/workflows/deploy.yml`):** Every push to `main` builds, validates, deploys to Cloudflare Workers via Wrangler, and submits `dist/sitemap.xml` to IndexNow.
- **Weekly Consensus Sync (`.github/workflows/sync-consensus.yml`):** Every Sunday at 06:00 UTC, `scripts/sync-consensus.mjs` queries Brave Search (`BRAVE_SEARCH_API_KEY`) for a rotating batch of 10 movies/week across sleep/comfort/cozy/low-stimulation discussions, updates `consensus` signals in `public/movies.json`, commits, redeploys, and pings IndexNow.
- **Weekly Streaming Sync (`.github/workflows/sync-streaming.yml`):** Every Sunday at 07:00 UTC (or on manual `workflow_dispatch`), `scripts/sync-streaming.mjs` queries TMDB (`TMDB_API_TOKEN` repository secret — TMDB API Read Access Token) for US flatrate/free/ad-supported watch providers, updates `streaming[]` in `public/movies.json`, validates, commits, redeploys, and pings IndexNow. Skips cleanly if `TMDB_API_TOKEN` is not configured.
- **Monthly Candidate Digest (`.github/workflows/monthly-candidates.yml`):** On the 1st of every month at 07:00 UTC, `scripts/discover-candidates.mjs` opens a GitHub Issue with up to 5 top-mentioned candidate movies not yet in `public/movies.json` (and switches to 1-in, 1-out swap suggestions once the catalog reaches 100 titles).

## Privacy & Security

- NapMovies uses cookieless analytics (self-hosted Dataflare) and sets strict security headers in `dist/_headers` (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- `scripts/security-headers.mjs` hashes executable inline scripts/styles (skipping non-executable `application/ld+json` blocks) and fails the build if `script-src` allows `'unsafe-inline'` or if any `_headers` line exceeds Cloudflare Workers' 2,000-character limit.
- `worker/index.js` serves build-time Markdown mirrors (`.md`) when clients send `Accept: text/markdown` and advertises them via `Link: rel="alternate"; type="text/markdown"`.

## Updating the movie catalog

Edit `public/movies.json`. Official rankings change only when `public/movies.json` is edited and the site is rebuilt.

Each movie entry uses this shape:

```json
{
  "id": "01",
  "title": "Harry Potter (Complete Film Series)",
  "year": 2001,
  "duration": 152,
  "status": "active",
  "napIndex": 9,
  "tags": ["Familiar", "Comfort Rewatch", "Low Stress", "Magic"]
}
```

Rules enforced by `npm run validate-movies`:

- Catalog size must stay between **50 and 100 movies**
- `id`, `title`, `year`, `status`, `napIndex`, and `tags` are required (`id` and generated `/movies/<slug>/` slugs must be unique)
- `duration`, `streaming`, `community`, and `consensus` are optional
- `napIndex` must be an integer from `1` to `10`
- `tags` must contain at least one value

## Project structure

```text
.github/workflows/   Automated deploy, weekly consensus sync, and monthly candidate digest
public/movies.json   Source catalog (50–100 owner-approved titles)
scripts/             Validation, SSR SEO/Markdown generation, Brave Search sync, IndexNow, CSP headers
shared/types.ts      Shared movie types
src/content/         Collection guide definitions
src/pages/           App routes (Home, Criteria, Guides, Movie detail pages)
src/components/      UI components and layout
worker/index.js      Cloudflare Worker for Markdown content negotiation
```
