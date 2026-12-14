# AGENTS.md

Rules version: 2026-12-13
Profile: A (public, Chrome Web Store extension)
Type: extension (Manifest V3, no backend)

## 0. Global rules (read first)

Memory tools: `memory_search "dev.rules"`, then `memory_get dev.rules.index`. Follow them; this file only adds repo specifics.
If you have no memory tools: (1) work on a branch, open a PR, run lint and tests before merging, never push to `main`; (2) never commit secrets, add no dependency without justification, update every affected doc in the same PR; (3) ask before store submission or anything irreversible.
If a rule here or in memory is wrong or missing, fix it (`dev.rules.maintenance`).

## 1. Snapshot

Finds the most reliable published and last-modified timestamps of the current page (content script parses meta tags, JSON-LD, headers and visible dates). Published in the Chrome Web Store. Runtime: `.nvmrc` (Node 26 LTS). Permissions: `activeTab`, `scripting`, `storage`; add none without justification in the PR and the store listing.

## 2. Commands

| Task            | Command                                                                                        |
| --------------- | ---------------------------------------------------------------------------------------------- |
| Install         | `npm ci`                                                                                       |
| Format          | `npm run format` (Prettier); CI runs `npm run format:check` before lint                        |
| Lint            | `npm run lint` (ESLint; `no-eval`, `no-implied-eval`, `no-new-func`, `no-script-url` enforced) |
| Test            | `npm test` (Jest, jsdom, Babel)                                                                |
| Build store zip | `npm run build` (writes `extension-v<version>.zip`)                                            |

## 3. Layout and repo rules

- Runtime files: `manifest.json`, `background.js` (service worker), `content.js`, `options.html`/`options.js`, `onboarding.html`/`onboarding.js`, `images/`, `_locales/` (9 languages). `build.js` lists exactly what ships in the zip: add every new runtime file there.
- `images/listing/` holds store promo assets; they never ship in the zip. `tests/` never ships.
- New user-visible strings go through `_locales/*/messages.json` in all locales (the localization test enforces key parity).
- Do not log full page URLs; use `sanitizeUrl` (origin plus path).

## 4. Testing specifics

Jest covers date extraction, background logic and localization. New extraction heuristics ship with tests that include real-world markup samples. Mock `chrome.*`. Manual QA for content-script or manifest changes: load unpacked, test on a static page and an SPA, confirm no console errors in the service worker or page.

## 5. Release and deploy

Runbook: `RELEASE.md`. `tag-release.yml` tags `v<manifest version>` when a merge changes the version; `release-zip.yml` builds the zip on the tag, validates it and attaches it to the GitHub Release. Store upload (Chrome Web Store) is manual and needs Brandon's go-ahead. Bump `manifest.json` and `package.json` together in the release PR and update the README release line.

## 6. Docs map (if you change X, check Y; then search the whole repo)

| Change                         | Check                                                                                    |
| ------------------------------ | ---------------------------------------------------------------------------------------- |
| Features or detection behavior | `README.md` (Features, How It Works), store listing copy, `images/listing/` promo assets |
| Options or settings            | `README.md` Configuration, `options.html`, `_locales/`                                   |
| Permissions                    | store permissions justification, README                                                  |
| New runtime file               | `build.js` zip list, `RELEASE.md`                                                        |
| Version                        | `manifest.json`, `package.json`, README release line                                     |

## 7. Ask first (repo-specific)

Chrome Web Store submission, adding permissions or host access, adding network calls or analytics.

## 8. Known gotchas

- `PRIVACY.md` is the privacy policy source; the store listing should link its GitHub URL (Brandon updates the listing). Keep it in step with `content.js` network use and stored data.
- Existing tags stop at v1.2.1 while the manifest is 1.4.0. Decision (Brandon, 2026-12-14): do not backfill; tag future releases only (`tag-release` handles it). Never move or reuse a tag.
- Pending Brandon (issue #47), GitHub UI only: secret scanning plus push protection, ruleset on `main` requiring a PR and the `test` check, enable auto-delete of head branches (the API is blocked for agents; agents also cannot delete remote branches, so merged branches linger until it is on). License: ISC (`LICENSE`).
- Store listing: the privacy policy URL is deliberately not edited now (Brandon, 2026-12-14); it is updated with the next release, linking `PRIVACY.md`.
- Actions minutes: CI is one job per PR and push to main (about 1 to 2 minutes each); `tag-release` runs on push to main (about 1 minute). Public repo, so it does not draw on the private-repo pool.
- Dependabot: Babel 8 and archiver 8 are adopted. `archiver` is ESM-only and loaded with `require()` in `build.js` (needs Node 22.12+). `web-ext lint` was rejected: it is Firefox-oriented and flags only Firefox-specific manifest points.
