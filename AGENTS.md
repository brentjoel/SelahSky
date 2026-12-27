# Selah Sky

Keep the internal `verselight-*` storage keys, cookie names and backup format (the app's old name): renaming them would wipe visitors' data. The old URL redirects to https://selah-sky.vercel.app; browser storage is per origin, so earlier visitors move their data with Export and Import.

Emotion-based Scripture, reflection, and prayer. Everyone is a guest. Personal data stays in the visitor's browser with JSON Export and Import backups. No server persistence for personal data.

Features are frozen: do the requested task, build nothing unrequested.

## Read first
Read `docs/PROGRESS.md` down to its Log. Then read only what the task touches:

| Task touches | Read |
| --- | --- |
| UI, copy, brand, accessibility | `docs/DESIGN.md`, `PRODUCT.md` |
| Structure, routes, data flow, storage | `docs/ARCHITECTURE.md` |
| Translations, verse display, caching, sharing | `docs/TRANSLATION-LICENSES.md` |
| Headers, API routes, secrets, dependencies | `docs/SECURITY.md` |
| Env vars, domains, deploys | `docs/OPERATIONS.md` |

## Workflow
1. Branch from `main`: `fix/`, `feat/`, `docs/`, `chore/` plus a short name. Never commit to `main`.
2. No new dependency without a one-line reason. Batch two or three small related items per PR.
3. Add or update a `node:test` (`scripts/test-*.mjs`) for logic changes and bug fixes when practical.
4. Verify with `npm run check`. For UI changes also run `npm run e2e` and look once at phone and desktop size. Do not run Lighthouse locally.
5. Add a `docs/PROGRESS.md` log entry of at most 3 lines for features and notable fixes only.
6. Commit, push, open a PR. Every PR merges with `gh pr merge --merge` once every CI check passes (owner decision 2026-11-23); never merge past a failing check. Never deploy production any other way.
7. Each release ends with `/impeccable audit` on the UI it changed, plus one wherever a change reshapes the UI; fix the material findings (owner decision 2026-11-21). Skip `critique` unless asked.

## Code
- Validate external input and browser storage.
- Never commit secrets. Keep values in ignored `.env.local` and hosting secrets; keep `.env.example` current.

## Privacy
- Never send user data to any server. The translation preference cookie is the sole documented preference exception; never put personal records in cookies, URLs, requests, or logs.
- Never add analytics or tracking without asking.
- Out of scope: notifications or PWA reminders, memorize mode and audio. AI belongs only to Project 3 (on-device feeling finder, owner decision 2026-11-20); it may suggest feelings and curated verses but never generate Scripture.

## Translation licensing
- Strictly noncommercial: no ads, payments, subscriptions, donations, or paid features. Do not introduce any of these without re-checking translation licenses.
- BSB is the default (owner decision 2026-12-24). Preserve wording and attribution; never invent Bible text.
- BSB, KJV, WEB, ASV use static public-domain files; KJV has special UK rights. The daily verse and share cards use WEB. Stored or linked `nlt` ids must keep opening as BSB (`retireNlt`). Keep the disabled NIV Coming soon option pending licensed access. Never scrape or copy NIV text.
- Re-check publisher terms in `docs/TRANSLATION-LICENSES.md` before changing usage, caching, display, or sharing.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
