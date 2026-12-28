# GOS-001B Acceptance Checklist

**Status:** YELLOW — first implementation slice committed; automated and manual acceptance still pending.  
**Branch:** `gos-001b/durable-memory-recovery-foundation`

Do not mark a checkbox complete because code exists. Attach exact commit, command, environment, result, and reviewer evidence.

## Implemented slice (verification pending)
- Separate GOS-001B IndexedDB database; GOS-001A source database is not upgraded or deleted.
- Legacy workspace source snapshot with SHA-256 digest.
- Canonical workspace record plus profile, project, milestone, task, and idea records.
- Atomic batch revisions and journal events; unchanged records are not revised.
- Read-back verification after committed writes.
- Deterministic backup with SHA-256 digest, record/revision/journal/snapshot payloads, and explicit restore confirmation.
- Pre-restore snapshot and post-restore read-back comparison.
- App integration and local service-worker precache.
- Recovery UI includes manual snapshot creation, a recovery-point selector, explicit restore confirmation, and pre-restore snapshot preservation.
- 27 Playwright tests passed in GitHub Actions run #79 on code commit a252f2ce65bd2a5401a7ab862199966d2c3020f2. A documentation-only update followed; the updated PR head is scheduled for another CI run.

## Architecture and data contract
- [ ] Record envelope and schema version are documented and validated.
- [ ] Stable IDs and immutable revision history are implemented.
- [ ] Repository adapter separates UI from IndexedDB.
- [ ] IndexedDB stores and transaction boundaries are documented.
- [ ] Journal events commit atomically with their domain mutation.
- [ ] No silent destructive cleanup, reset, or downgrade path exists.

## Migration
- [ ] Empty database initializes correctly.
- [ ] Existing GOS-001A version-1 workspace migrates without data loss.
- [ ] Migration is deterministic and safe to retry.
- [ ] Pre-migration recovery copy is preserved and verified.
- [ ] Interrupted migration preserves source data.
- [ ] Unknown newer schema enters safe read-only/recovery state.
- [ ] Malformed legacy records are quarantined/preserved without automatic reset.

## Durable writes and revisions
- [ ] Successful writes are confirmed only after transaction completion.
- [ ] Read-back verification confirms committed records.
- [ ] Revisions preserve the original and every superseding version.
- [ ] Failed write or quota error retains last known-good durable state.
- [ ] Aborted transaction and browser restart do not produce partial logical writes.
- [ ] Journal and record state cannot diverge after a failed transaction.
- [ ] No content-bearing personal data is written to diagnostics.

## Backup integrity
- [ ] Export envelope includes format, versions, workspace ID, timestamp, counts, payload, digest.
- [ ] Canonical serialization is deterministic.
- [ ] SHA-256 digest verifies after export and import.
- [ ] Tampered payload is rejected.
- [ ] Malformed, unsupported, oversized, duplicate-ID, and broken-reference files are rejected.
- [ ] Rejected backup leaves the live workspace unchanged.
- [ ] Empty and populated exports both validate.
- [ ] Integrity language does not imply authenticity, encryption, or anti-tamper protection.

## Restore and recovery
- [ ] Restore parses into isolated staging before touching live data.
- [ ] User sees a preview before restore.
- [ ] Replace requires a verified pre-restore recovery snapshot and explicit confirmation.
- [ ] Failed/interrupted restore leaves prior workspace intact.
- [ ] Successful restore is read back and compared with staged content.
- [ ] Merge is disabled unless deterministic non-destructive conflict behavior is proven.
- [ ] Recovery drill is documented and independently repeated.
- [ ] Recovery statuses accurately distinguish in-memory, durable, verified, and failed states.

## Accessibility and device validation
- [ ] Automated accessibility checks pass for changed views.
- [ ] Keyboard and screen-reader behavior is reviewed.
- [ ] 320px viewport, zoom, and reflow tests pass.
- [ ] iPhone Safari manual checks completed.
- [ ] Chromebook Chrome manual checks completed.
- [ ] Offline behavior and backup file handling documented per device.

## CI and release boundaries
- [ ] Fresh CI run passes on exact GOS-001B branch head.
- [ ] All test logs and artifacts reviewed.
- [ ] Security/privacy limitations are documented.
- [ ] GOS-001A outstanding CI and device gates remain separately tracked.
- [ ] No cloud sync, authentication, encryption claim, paid provider, deployment, or production data added.
- [ ] Owner reviews evidence before any merge; merge and deployment require separate approval.

## Known limitations until separately engineered
- Browser IndexedDB is local browser storage, not guaranteed permanent storage.
- Browser/device loss can still cause data loss without an external user-controlled backup.
- SHA-256 detects accidental corruption but does not authenticate the source or prevent deliberate tampering.
- This release is not an encrypted vault and is not multi-device synchronization.
