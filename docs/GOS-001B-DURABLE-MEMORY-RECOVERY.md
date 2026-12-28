# GOS-001B — Durable Memory, Version History, and Recovery

**Parent:** GOS-001 / Genesis Operating System  
**Build branch:** `gos-001b/durable-memory-recovery-foundation`  
**Starting point:** GOS-001A adaptive lifecycle branch  
**Status:** YELLOW — first durable-storage vertical slice implemented; automated verification and remaining recovery gates pending  
**Release boundary:** local-only prototype; no cloud sync, identity service, encryption claim, paid provider, or production deployment.

## 1. Mission

Make Genesis local workspace data dependable across normal use, browser restarts, application upgrades, interrupted writes, and recoverable user mistakes. Preserve meaningful originals and revisions. Give the owner understandable backup, restore, and integrity controls.

GOS-001B builds on GOS-001A. It does not replace the Command Universe data architecture or create a separate memory silo. The long-term GOS-001/GOC-001 contracts remain authoritative; this release implements a narrow, testable local vertical slice.

## 2. Non-negotiable rules

1. **Preserve before changing:** important records are revised through new versions; do not silently overwrite originals or historical decisions.
2. **No destructive auto-repair:** if stored data is corrupt, unknown, or cannot be migrated, stop writes to that dataset, preserve the raw record where possible, and offer export/recovery guidance. Never silently reset the database.
3. **Atomic user operations:** a logical change and its journal entry either commit together or neither is reported as saved.
4. **Explicit restore:** validate the complete backup before changing live data. Show a preview and require a clear owner confirmation.
5. **Recovery before replacement:** create and verify a pre-restore recovery snapshot before replacing the current workspace.
6. **Honest integrity claims:** checksums detect accidental corruption; they do not prove who created a file or prevent deliberate tampering.
7. **Local means local:** this release does not synchronize across devices. Browser storage can be cleared, evicted, or lost with the device.
8. **No secrets in client code or backups:** credentials, access tokens, API keys, and session secrets are outside this data model.
9. **Owner control:** export, restore, pause, and recovery status are visible. No background network transfer.
10. **Truthful status:** distinguish written, read-back verified, backup validated, restore tested, and independently verified.

## 3. Scope

### Included

- A versioned storage envelope and explicit schema version.
- IndexedDB database versioning and deterministic migration functions.
- A durable local journal for committed workspace mutations.
- Record identity and revision metadata for projects, milestones, tasks, ideas, decisions, and artifacts metadata.
- Atomic persistence of workspace state and corresponding journal event.
- Startup validation and safe read-only/quarantine behavior for unknown or corrupt records.
- Versioned backup format with manifest, record counts, schema version, export timestamp, and SHA-256 integrity digest.
- Backup preflight: size limits, format/version validation, digest validation, record validation, reference validation, duplicate-ID detection, and preview.
- Explicit restore choices: create a separate recovery copy, merge only under documented collision rules, or replace after pre-restore snapshot and confirmation.
- Recovery drill and evidence-based acceptance tests.
- Clear storage quota, browser clearing, device loss, and backup limitations.

### Excluded

- Multi-device/cloud synchronization and conflict resolution.
- Login, identity, multi-user access, or role enforcement.
- Encryption-at-rest or end-to-end encryption claims.
- AI-driven memory extraction, autonomous actions, or background agents.
- Automatic deletion, retention expiry, or deduplication that discards source records.
- Remote backup providers, paid services, or telemetry.
- Production release or merge approval.

## 4. Data and revision contract

Every durable domain record must have:
- stable `id`;
- `recordType`;
- `schemaVersion`;
- `createdAt` and `updatedAt` timestamps;
- `revision` as a monotonically increasing integer within that record;
- `status` where applicable;
- `content` containing the validated domain fields;
- optional `supersedesRevision` / `supersedesRecordId` references.

A revision creates a new immutable history entry. The current view may point to the latest accepted revision, but prior revisions remain exportable and recoverable. Corrections are new revisions, not silent edits to history. Deletion is not implemented in this release; if later approved, it must be an explicit, auditable tombstone governed by an owner retention policy and legal requirements.

The journal records committed operations with stable event IDs, record IDs, revision numbers, operation type, timestamp, and schema version. It is a local recovery/audit aid, not a tamper-proof audit log.

## 5. Storage architecture

Use a repository adapter so UI code does not directly manipulate IndexedDB object stores.

Initial local database stores:
- `meta`: database schema version, migration state, workspace ID, last successful checkpoint.
- `records`: current validated record envelopes keyed by stable record ID.
- `revisions`: immutable revision envelopes keyed by record ID + revision.
- `journal`: committed local mutation events with unique event IDs.
- `snapshots`: verified local recovery snapshots and backup metadata.

Use IndexedDB transactions across all stores involved in one logical operation. A write is reported as saved only after transaction completion and a read-back check appropriate to the operation. Use bounded record and backup sizes; handle quota and transaction aborts without discarding the last known-good state.

Do not assume browser storage is permanent or encrypted. Provide a visible reminder to export backups to a user-controlled location.

## 6. Migration contract

- Each migration has a source version, target version, deterministic transformation, and validation.
- Never mutate the only copy of the old schema before the migrated dataset has passed validation.
- Create a pre-migration snapshot or preserve the original database version/records before applying a migration.
- Migration runs once per version transition and is safe to retry.
- Unknown newer schemas are not downgraded or overwritten.
- If migration fails, preserve the source, enter a clear recovery/read-only state, and provide diagnostic information that does not expose sensitive content.
- Tests cover empty, populated, legacy, partially written, unknown-version, and malformed datasets.

## 7. Backup format and integrity

Proposed envelope:
- `format`: `GENESIS-GOS-BACKUP`;
- `formatVersion`;
- `schemaVersion`;
- `workspaceId`;
- `createdAt`;
- `recordCounts`;
- `payload`: records, revisions, journal checkpoint, and relevant metadata;
- `integrity`: SHA-256 digest over a documented canonical serialization of the payload and manifest fields.

Canonicalization must be deterministic and tested across key ordering. Reject malformed, unsupported, oversized, duplicate, or reference-invalid backups before touching the live workspace. The digest is an accidental-corruption check only; without a trusted signature/key, it is not proof of authenticity.

Export must never claim success until the generated backup has been constructed and its digest verified in memory. The user controls where the file is saved.

## 8. Restore contract

1. Read the selected file into an isolated staging object.
2. Check file size and supported format/schema.
3. Verify digest before parsing domain data as trusted.
4. Validate every record, revision, event, ID, and reference.
5. Show a summary preview and selected restore mode.
6. For replace: export/create a pre-restore snapshot, verify it, and require explicit confirmation.
7. Apply staged data in one transaction; if it fails, the previous live workspace remains intact.
8. Read back and verify the restored state.
9. Record a restore event and report exactly what succeeded or failed.

Merge behavior must be deterministic and non-destructive: same ID + same revision + same digest is an identical record; same ID with divergent content is a conflict and must be preserved as a conflict candidate, never silently overwritten. If safe merge cannot be implemented within this release, disable it and offer validated separate export/replace only.

## 9. Recovery and failure states

The interface must distinguish:
- Saved locally
- Save pending
- Save failed — prior saved state retained
- Storage unavailable — current session is not durable
- Backup created and integrity checked
- Backup invalid — current workspace unchanged
- Restore preview ready
- Pre-restore snapshot verified
- Restore completed and read-back verified
- Restore failed — prior workspace retained
- Recovery required — source data preserved; writes paused

Do not present in-memory state as durable. Do not silently retry destructive actions. Do not delete unknown object stores or database versions.

## 10. Security and privacy boundaries

- Use synthetic test data only in automated tests.
- Do not log record contents, personal notes, or backup payloads.
- No secrets or credentials in records, export, local storage, or diagnostics.
- IndexedDB is not a secure vault. A same-origin script or compromised device may access it.
- SHA-256 checksum is not encryption, authentication, or anti-tamper protection.
- Encryption design is a separate security review before any sensitive data is stored.
- No cloud connection or external transfer in GOS-001B.

## 11. Acceptance gates

GOS-001B is not complete until:
1. schema migration tests prove old data remains recoverable after success and failure;
2. each logical write is atomic with its journal event;
3. injected quota, abort, reload, and corrupted-record tests preserve last known-good data;
4. unknown schema versions never get reset or downgraded;
5. backup export produces deterministic, validated checksums;
6. malformed, altered, oversized, duplicate-ID, and broken-reference backups are rejected without changing live data;
7. restore preview and pre-restore snapshot are verified;
8. interrupted restore leaves the previous workspace intact;
9. post-restore read-back matches the staged payload;
10. revision history preserves originals and superseding changes;
11. recovery drill is documented and independently repeated;
12. accessibility, narrow viewport, keyboard, and manual iPhone/Chromebook checks are completed for changed UI;
13. CI passes on the exact branch head and all limitations are recorded.

A green result must identify exact commit, test command, environment, expected/actual result, evidence, reviewer, and limitations. Code presence or a narrow smoke test is not proof of completion.

## 12. Work sequence

1. Inspect and map GOS-001A persistence, validation, and UI boundaries.
2. Define record envelopes, IndexedDB stores, and migration path without changing current behavior.
3. Implement repository adapter and atomic journal write.
4. Implement revisions and recovery snapshots.
5. Implement deterministic backup envelope and checksum.
6. Implement staged preview and safe restore.
7. Add failure-injection, migration, integrity, revision, and recovery tests.
8. Update user-facing recovery status and help text.
9. Run CI; inspect logs; fix failures.
10. Update acceptance evidence and propose the next release only after gates pass.

## 13. Current implementation and evidence

Implemented on this branch:

- Separate versioned IndexedDB database with metadata, current records, immutable revisions, journal events, and recovery snapshots.
- Read-only migration from GOS-001A. The original database is never upgraded or deleted; its source workspace is preserved in a digest-checked migration snapshot and verified before the migrated workspace opens.
- Startup avoids re-reading the legacy database after migration. Missing metadata, missing canonical workspace data, unsupported metadata schema, and interrupted migration fail safely without automatic reset.
- Canonical workspace record plus separate profile, project, milestone, task, and idea records.
- Atomic multi-record writes; changed records receive immutable revisions and journal events in the same transaction. Unchanged records do not receive unnecessary revisions.
- Transaction completion and read-back verification before saves are reported as successful.
- Deterministic backup serialization, SHA-256 integrity checks, size limit, manifest counts, record/revision-chain validation, journal-to-revision completeness, snapshot integrity checks, and strict workspace validation.
- Explicit backup restore with confirmation, a verified pre-restore snapshot, a single IndexedDB replacement transaction, and post-restore read-back comparison.
- Explicit local recovery-point restore from the UI. The selected snapshot is integrity-checked, a pre-restore snapshot is created, and restore is confirmed before replacement.
- GOS-001A version-1 backup import remains supported with a pre-import snapshot and a new workspace revision.
- Local revision and recovery status is visible in Mission Control. The interface states that the feature is local-only and does not claim encryption or permanent storage.
- Service worker precaches the storage module for offline app-shell use.
- Draft PR #10 opened against GOS-001A; no merge or deployment performed.

Automated evidence:
- GitHub Actions push run #102 and pull-request run #103 both passed structural validation and all **31 browser tests** on the exact then-current PR head `1825e60dff16b6d2ea6342076f15c167e5219e9d`. This includes the additional future-schema preservation and oversized-backup rejection tests, as well as interrupted migration, interrupted restore, snapshot restore, and recovery UI tests.
- This document/checklist update is documentation-only. The successful run above verifies the complete code and test suite on the immediately preceding head; no application code changed afterward.

Remaining acceptance gates:
- Exact-current-head CI must pass, including all expanded browser tests.
- Dedicated negative tests for blocked database upgrades, unsupported metadata schema, oversized backup, and more malformed reference combinations remain desirable.
- iPhone Safari and Chromebook Chrome manual checks, first-load/repeat-offline checks, zoom/reflow, keyboard, screen-reader, and assistive-technology review remain outstanding.
- Storage quota and real-device interruption behavior require manual/device validation beyond simulated browser tests.
- GOS-001A PR #9 remains separate, draft, and unmerged; its own latest-head CI and device acceptance must be handled separately.
- Browser IndexedDB can be cleared, evicted, or lost with the device. Keep a user-controlled external backup. This is not an encrypted vault, cloud sync, multi-user system, or production release.

GOS-001B is a draft review only. No merge, deployment, public release, paid service, or destructive data operation is authorized by this work.
