# Release runbook

Template. Extends `dev.rules.release-checklist`, `dev.rules.versioning`, `dev.rules.deploy-verify` and (extensions) `dev.rules.extension-release`. Replace placeholders; delete N/A sections. Keep this file accurate: change it in the same PR as any process change.

## 1. Pre-merge (release PR)

- [ ] Tier 3 checks pass locally and in CI.
- [ ] Versions bumped; changelog or Version History row added.
- [ ] Docs, store listing copy, permissions justifications, screenshots and promo assets match what ships (docs-currency gate).
- [ ] Unit tests pass (`npm test`); no live tests in this repo.
- [ ] Manual QA on the built zip: unzip, load unpacked, test on a static page and an SPA, no console errors.
- [ ] CI green. Merge per merge-checks.

## 2. Post-merge (automated, watch)

- [ ] `tag-release` created tag `v<version>` and the GitHub Release.
- [ ] Extensions: `release-zip` attached the zip to the Release.

## 3. Store submission (extensions, manual, needs Brandon's go-ahead)

- [ ] Download the zip from the Release; install it and smoke test.
- [ ] Upload the same zip to Chrome Web Store and Edge Add-ons; submit.
- [ ] Record the submission date in README.

## If it fails

Do not continue to the next stage. Fix forward with a normal PR (a revert PR is fastest). Never move or reuse a tag.
