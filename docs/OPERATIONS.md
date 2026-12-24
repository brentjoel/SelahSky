# Operations

Deployment, maintenance and delivery reference for Selah Sky. See the [project overview](../README.md).

## Local setup

Use Node.js 24 and npm. On PowerShell, use `npm.cmd` / `npx.cmd` if script launchers are blocked.

```sh
npm ci
```

Copy `.env.example` to ignored `.env.local`, then fill in values privately:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public, build-time HTTPS origin used by About and metadata. Set to `https://selah-sky.vercel.app` using the stable production HTTPS origin, not a deployment-specific URL. Keep this in configuration rather than hardcoding it in application code. No path, query, fragment, or credentials. Defaults to `http://localhost:3000` when omitted locally. Rebuild after changing it. |

```sh
npm run dev
```

Open http://localhost:3000. Smoke path: turn the wheel to Anxious > Worried about the future, change translation in Settings, Compare, Save, Share, then check My Verses and Journal. Never print or commit `.env.local`.

## Checks

```sh
npm run check     # typecheck, lint, unit tests, data validation, build
npm run e2e       # Playwright flows on phone and desktop
```

CI also runs the visual regression job (`npm run e2e:visual`) and Lighthouse (90+ in every category). Do not run Lighthouse locally.

README screenshots and the demo video (`docs/media/demo.webm`) come from a production build with WEB only:

```sh
npm run build
npx playwright test e2e/capture.spec.ts --project=desktop --grep @capture
```

## Privacy, deletion, and backups

Export from My Verses regularly. Backups are JSON and include private journal notes in plain text unless the optional journal passcode is set, in which case notes, letters and prayers stay AES-GCM encrypted in the file. Keep them safe; do not attach them to issues or logs. Import reads a file locally, validates it, previews counts, and asks before replacing all records. Export current data first. No upload or sync occurs. Schema 2 accepts the implemented journal, activity, badge, letter, anchor, path and mark records, and version 1 backups still import; unknown versions, unexpected fields, invalid relationships and files over 5 MiB are rejected without replacement.

Remove saves/collections in My Verses and reflections in Journal. Reflection deletion retains historical activity and milestones. Clear this site's data in browser settings to erase all records and preferences; delete backups separately. Clearing data, eviction, private browsing, and device loss can remove records. Storage failures keep ordinary edits only in the current tab; Export before leaving. A failed persistent import keeps existing data. Conflicts require explicit reload; unreadable storage offers raw recovery before confirmed reset. Preview, localhost, and production have separate storage. To move records, Export then Import on the destination origin.

The validated one-year translation cookie is the documented preference exception sent to the server. Normal hosting requests expose public page URLs and network metadata; never put personal records in requests, cookies, URLs, or logs. See `/about#privacy` and [architecture](ARCHITECTURE.md).

## Translation sources

Every translation is a local file, so no Bible service or key is involved at runtime. `NLT_API_KEY` is no longer read (2026-12-24) and can be deleted from Vercel and `.env.local`. Backups hold references and translation ids, never Scripture text. See [translation terms](TRANSLATION-LICENSES.md).

KJV, WEB, and ASV static data come from [bible-api.com](https://bible-api.com/); BSB from [BereanBible.com](https://bereanbible.com/bsb.txt). KJV has special UK rights. WEB/ASV are public domain; BSB was dedicated to the public domain April 30, 2023. Full source links and WEB trademark credit appear at `/about#credits` and `/licenses`. NIV stays disabled pending licensed access. Recheck terms before changing usage, display, sharing, caching, or noncommercial status.

## Operational monitoring

Server logs emit only `[verselight] server_error`, at most once per minute per instance. The error hook ignores error/request/context arguments. Sampled warnings indicate a problem; they are not precise counts, alerts, or durable monitoring. There is no client error upload, analytics, or tracking. Do not add them without approval. Inspect warning codes in Vercel Runtime Logs; do not enable request-body/cookie capture. Hosting/framework access logs are outside this logger and require a separate retention/access review.

## Vercel verification reference

Launch verification is complete per owner confirmation. Keep this checklist for future deployment reviews; the historical audit evidence is in [SECURITY.md](SECURITY.md).

- [ ] In project `verselight`, confirm Git repository `brentjoel/verselight`, production branch `main`, Next.js preset, repository-root directory, Node.js 24, lockfile install, and `npm run build`.
- [ ] Branch previews are off (`vercel.json` deploys `main` only, to save the free build quota). For a one-off preview, run `npx vercel` from the branch. Keep production unchanged until approval.
- [ ] In **both Preview and Production scopes**, confirm `NEXT_PUBLIC_SITE_URL` for the intended public origin. Redeploy the preview after environment changes.
- [ ] Check Domains and deployment status: confirm whether the supplied URL is stable or deployment-specific; set the intended production origin in `NEXT_PUBLIC_SITE_URL`. Check HTTPS, About's site link, and its canonical/OG URL after a build. Preview About links intentionally use the configured origin.
- [ ] On the preview, verify BSB is the default, attribution, cookie persistence, Compare, and WEB.
- [ ] Review Runtime Logs, access settings and retention. Confirm warning codes contain no cookies, notes or backups. Leave Analytics, Speed Insights, session replay and external log drains disabled unless separately approved.
- [ ] In narrow/wide layouts and both themes, check the daily WEB passage, WEB card download/open controls, `/about`, `/licenses`, footer links, keyboard focus/skip link, headings, contrast, zoom/wrapping, and reduced motion. Verify Journal and My Verses Export/Import with disposable records; confirm no record/backup requests leave the browser in DevTools Network.
- [ ] Review security/licensing, backup recovery, diff and preview. Obtain user approval before merging to `main`. After an approved merge, verify the production deployment and repeat the read/credits/privacy smoke check. A pushed branch is not proof of hosting verification.

## Delivery workflow

Follow [AGENTS.md](../AGENTS.md). GitHub Actions is the gate for each PR; Vercel builds only `main` (production). No independent production deployment.
