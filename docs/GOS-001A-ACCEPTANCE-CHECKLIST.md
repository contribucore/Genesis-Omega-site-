# GOS-001A Acceptance Checklist

Status is evidence-based. A checkbox is not complete merely because a feature exists in the prototype.

## Automated checks

- [x] Structural HTML/manifest/service-worker checks are defined in `tests/gos-smoke.py`.
- [x] Playwright lifecycle, preference, idea inbox, backup/restore, and offline app-shell tests are defined.
- [x] Rejected malformed, oversized, and invalid-preference imports are covered, with active-work preservation assertions.
- [x] Synthetic quota/write-failure and interrupted-transaction tests check restoration of the last durable workspace and survival after reload.
- [x] Startup tests cover unavailable browser storage and an unreadable saved workspace without overwriting the unreadable record.
- [x] Automated axe-core accessibility scans are defined for the populated Home, Projects, Idea Inbox, Preferences, and Backup views.
- [x] A 320px viewport horizontal-overflow check is defined for primary views.
- [x] Keyboard focus checks cover the skip link and first primary navigation control.
- [x] Playwright and axe-core dependencies are pinned in the CI install step; browser binaries are cached.
- [x] Weekly GitHub Actions dependency update checks are configured through Dependabot.
- [ ] Fresh GitHub Actions run passes on the current branch head, including all newly added tests.
- [ ] Review and resolve any failures reported by the automated accessibility scan.

## Manual device and accessibility acceptance

Record device, OS/browser version, date, tester, result, and any issue link. Do not record personal data in test fixtures.

| Test | iPhone Safari | Chromebook Chrome |
|---|---|---|
| Initial load over HTTPS | [ ] | [ ] |
| Create mission and reload | [ ] | [ ] |
| Edit preferences and reload | [ ] | [ ] |
| Export backup and restore into clean browser profile | [ ] | [ ] |
| Reject invalid backup without losing current data | [ ] | [ ] |
| Offline after successful first visit | [ ] | [ ] |
| Reopen offline after browser restart | [ ] | [ ] |
| Narrow viewport / zoom / reflow | [ ] | [ ] |
| Keyboard-only operation where supported | [ ] | [ ] |
| Screen-reader labels and reading order | [ ] | [ ] |
| Reduced-motion preference | [ ] | [ ] |
| High-contrast preference and text scaling | [ ] | [ ] |
| Touch target usability on phone | [ ] | N/A |

## Data integrity and recovery

- [ ] Test browser storage unavailable at startup.
- [ ] Test storage quota failure during a user edit.
- [ ] Test interrupted transaction and browser restart.
- [ ] Test corrupted local database handling without automatic destructive reset.
- [ ] Test backup export when the workspace is empty and populated.
- [ ] Test backup import with duplicate IDs, missing fields, oversized collections, and invalid references.
- [ ] Verify current workspace remains recoverable after every rejected import or failed write.

## Release boundaries

- [ ] Independent review of security, privacy, accessibility, and recovery claims.
- [ ] Owner reviews evidence and approves any merge separately.
- [ ] Deployment requires a separate explicit approval.
- [ ] No production data, credentials, paid provider, cloud sync, email, AI execution, or hardware control is introduced without a separate design and approval.

## Current limitations

This is a local browser prototype, not a secure vault or production account system. IndexedDB is browser/device-local and can be cleared by the browser or user. Offline app-shell operation requires a secure origin and a successful initial load. Automated Chromium and axe checks do not replace real-device, assistive-technology, security, or privacy testing.
