# 0002 BSB by default (was NLT with WEB as the fallback)

Status: revised 2026-12-24. The original decision below is superseded.

## Decision (2026-12-24)
BSB is the default translation. NLT and its provider code are removed. BSB, KJV, WEB and ASV come from static public-domain files; the daily verse and share cards stay on WEB. NIV stays a disabled "Coming soon" option.

## Why
- Tyndale's NLT API ends on January 1, 2027. Keeping NLT would show every default reader an "unavailable" note.
- BSB is modern, readable, public domain and already bundled, so reading needs no key, quota or outside service.

## Consequences
- Old `nlt` cookies, Compare links, saved verses and backups open as BSB. A verse saved in both becomes one save and stays in its collections.
- Visitors who chose NLT read a different translation now; About and Licenses say so.
- `lib/verse-passage.ts` stays the single place a licensed provider could be added.

## Revisit when
A licensed NLT or NIV source becomes available on terms that fit a noncommercial app.

## Original decision (2026-11, superseded)
NLT is the default translation, fetched server-side from the official Tyndale API. If it fails or the quota guard trips, the app shows the World English Bible (WEB) with a visible note. KJV, WEB, ASV and BSB come from static public-domain files. NIV stays a disabled "Coming soon" option.

### Why
- NLT is warm and readable, which fits the product. Its license allows display through the official API but not storage or reuse.
- The API key must stay secret, so the call lives on the server.
- WEB is public domain and modern enough to be a gentle, honest fallback. Showing a labeled fallback beats showing nothing.

### Consequences
- NLT text is never cached, stored in the browser, written to backups, put in share cards or committed. Share cards, the daily verse, tests and screenshots use WEB.
- Quota protection is best effort and per server instance.
- The provider layer stays extensible so a licensed NIV could be added.

