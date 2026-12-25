# Translation terms

Strictly noncommercial: no ads, subscriptions, donations or paid features. Re-check publisher terms here before changing usage, caching, display, sharing or commercial status. Licensing evidence with quotes is in [SECURITY.md](SECURITY.md#licensing-evidence).

## NLT (retired)

Tyndale's [NLT API](https://api.nlt.to/) ends on January 1, 2027, so NLT was removed on 2026-12-24 and BSB became the default. The app ships, requests and stores no NLT text. Old `nlt` cookies, links, saves and backups open as BSB. Bringing NLT back would need a new license from [Tyndale](https://www.tyndale.com/permissions).

## Public domain

- [WEB](https://ebible.org/engwebp/copyright.htm): public domain; the trademark identifies unchanged text. Cards preserve wording and credit WEB, eBible.org and public domain.
- [ASV 1901](https://ebible.org/asv/copyright.htm): public domain.
- [BSB](https://berean.bible/licensing.htm): dedicated to the public domain on April 30, 2023. The default for reading. Psalm titles, which the BSB source runs into verse 1, are left out as in the other three files (`scripts/psalm-titles.mjs`); the verse words are unchanged.
- [KJV](https://ebible.org/eng-kjv/copyright.htm): UK letters-patent restrictions; disclosed at `/licenses`, never claimed as worldwide public domain.
- KJV, WEB and ASV came from bible-api.com; BSB from BereanBible.com. They live in `data/verses/`. `npm run fetch:verses` is only for deliberate updates.

## Sharing and display decisions

- Daily verse and share cards use WEB only, labeled even when another translation is preferred. The share route accepts one canonical curated reference with `translation=web` and nothing else.
- Successful public WEB card images may be cached (owner request, 2026-10-17); errors stay `no-store`.
- Dawn reveal and the carousel only style real DOM text; wording, whitespace and attribution are unchanged and readable at once. Verse text is never drawn into WebGL.
- Any new translation in images needs its own terms review.

## Feeling finder

The on-device feeling finder (`lib/feeling-words.ts`) scores a visitor's words against a lexicon of plain phrases written for this app. It contains no Bible text from any translation, was not trained or tuned on NLT or NIV, and only returns existing feelings, which link to the curated references. It never generates or paraphrases Scripture. See [ADR 0005](decisions/0005-on-device-ai.md).

## NIV

[Biblica permissions](https://www.biblica.com/permissions/) offer a noncommercial license through [API.Bible](https://api.bible/) or [YouVersion Platform](https://platform.youversion.com/) for apps **without AI/ML features**. Project 3 (the on-device feeling finder on `/not-sure`, built in Phase E) is an AI-style feature, so this condition rules NIV out while it exists; re-check before pursuing NIV. NIV stays disabled as Coming soon. Never scrape or copy NIV text.

Last full recheck of all sources: 2026-10-17.
