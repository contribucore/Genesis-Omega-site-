# GOS-001B Acceptance Checklist

**Status:** YELLOW — implementation complete for the first durable-storage slice; exact-head CI and manual device acceptance remain.  
**Branch:** `gos-001b/durable-memory-recovery-foundation`  
**Draft review:** [PR #10](https://github.com/contribucore/Genesis-Omega-site-/pull/10)

A checkbox is complete only when the implementation exists and the stated test/evidence supports it. Manual checks remain unchecked until performed on the named device.

## Implemented slice

- [x] Separate GOS-001B IndexedDB database and stores; GOS-001A database is read-only during migration.
- [x] Canonical workspace plus separate profile, project, milestone, task, and idea records.
- [x] Immutable revisions and atomic journal events for changed records.
- [x] Read-back verification after committed writes.
- [x] Legacy source snapshot with SHA-256 verification; original GOS-001A data is not deleted or upgraded.
- [x] Deterministic backup, manifest counts, digest verification, revision-chain checks, journal-reference checks, and explicit restore confirmation.
- [x] Pre-restore snapshots and post-restore read-back checks.
- [x] Explicit local recovery-point restore from the interface.
- [x] GOS-001A backup import compatibility.
- [x] User-visible local revision/recovery status and offline app-shell precache.
- [x] Automated tests for migration, interrupted migration, immutable revisions, atomic writes, interrupted restore, snapshot restore, backup tampering, duplicate records, missing revision history, and missing journal history.

## Architecture and data contract

- [x] Versioned record envelope and schema validation.
- [x] Stable record IDs and immutable revision history.
- [x] Repository adapter separates app UI from IndexedDB.
- [x] Metadata, records, revisions, journal, and snapshots stores are implemented.
- [x] Journal events commit atomically with their record mutations.
- [x] No silent destructive cleanup, reset, or downgrade path.
- [ ] Future schema-upgrade migration strategy is tested against a real newer database version.

## Migration

- [x] Empty GOS-001B database initializes.
- [x] Existing GOS-001A version-1 workspace migrates without deleting or upgrading the source.
- [x] Interrupted migration rolls back and can be retried.
- [x] Pre-migration source snapshot is preserved and digest-verified.
- [x] Malformed legacy workspace is rejected without changing the source.
- [x] Missing/unsupported GOS-001B metadata or canonical workspace data fails safely without automatic reset.
- [ ] Blocked database-upgrade behavior is tested with two real browser tabs/devices.
- [ ] Future/unknown schema behavior has a dedicated automated regression test.

## Durable writes and revisions

- [x] A successful save is reported only after transaction completion.
- [x] Read-back verification confirms committed records.
- [x] Revisions preserve the original and each superseding version.
- [x] Aborted single-record and multi-record writes do not leave partial record/journal data.
- [x] Interrupted restore leaves the live workspace unchanged and preserves a pre-restore snapshot.
- [x] Journal events and record revisions share the same transaction.
- [x] No record content is intentionally written to diagnostics.
- [ ] Real browser storage-quota exhaustion and device interruption are tested on target devices.

## Backup integrity

- [x] Export envelope includes format, versions, workspace ID, timestamp, counts, payload, and digest.
- [x] Canonical serialization is deterministic.
- [x] SHA-256 digest is checked on export and import.
- [x] Tampered payload is rejected.
- [x] Duplicate record IDs, missing revision history, and missing journal history are rejected.
- [x] Workspace schema and references are validated before restore.
- [x] Backup payload size is capped at 2 MB in code.
- [ ] Oversized-backup rejection has a dedicated automated test.
- [ ] More malformed snapshot/reference permutations receive dedicated tests.
- [x] Integrity language does not imply encryption, authenticity, or anti-tamper protection.

## Restore and recovery

- [x] Backup is fully validated before live data is changed.
- [x] Restore confirmation shows a record/revision count preview.
- [x] Replace requires a verified pre-restore snapshot and explicit confirmation.
- [x] Restore is applied in one IndexedDB transaction.
- [x] Failed/interrupted restore leaves prior workspace intact.
- [x] Successful restore is read back and compared with the validated backup.
- [x] Merge is not offered; no unproven automatic merge behavior.
- [x] Local recovery points can be created, listed, integrity-checked, and restored.
- [ ] Manual recovery drill on iPhone Safari and Chromebook Chrome is still required.
- [x] UI distinguishes verified local saves from storage failure; it does not claim cloud or permanent storage.

## Accessibility and device validation

- [x] Automated axe-core scans are defined for populated primary views.
- [x] Automated narrow-viewport and keyboard-focus checks are defined.
- [ ] Manual screen-reader and assistive-technology review.
- [ ] Manual zoom/reflow, contrast, touch-target, and reduced-motion review.
- [ ] iPhone Safari first-load and repeat-offline checks.
- [ ] Chromebook Chrome first-load and repeat-offline checks.
- [ ] Backup export/import and snapshot restore verified on both target devices.

## CI and release boundaries

- [x] GitHub Actions push run #102 and pull-request run #103 passed structural checks and all 31 browser tests on PR head `1825e60dff16b6d2ea6342076f15c167e5219e9d`.
- [x] Run #102/#103 logs reviewed; all 31 browser tests passed.
- [ ] Optional final documentation-only commit CI check; no application code changed after the successful 31-test run.
- [x] Security/privacy limitations documented.
- [x] GOS-001A PR #9 remains separately tracked and unmerged.
- [x] No cloud sync, authentication, encryption claim, paid provider, production deployment, or hardware control added.
- [ ] Owner reviews the final evidence before any merge; merge and deployment require separate approval.

## Known limitations

- IndexedDB is local browser storage. Browsers can clear, evict, or lose it; it is not guaranteed permanent storage.
- Device/browser loss can still cause data loss without an external user-controlled backup.
- SHA-256 detects accidental corruption; it does not authenticate the source, encrypt data, or prevent deliberate tampering.
- This is not an encrypted vault, multi-device synchronization, multi-user collaboration, or production release.
