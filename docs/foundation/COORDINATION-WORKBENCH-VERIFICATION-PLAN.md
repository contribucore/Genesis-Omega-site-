# Coordination Workbench Prototype — Verification Plan

**Artifact:** `coordination-engine-prototype/index.html`  
**Status:** Implemented as a local-browser prototype; automated browser tests not yet run.  
**Environment:** Modern browser with JavaScript and localStorage enabled.

## Scope truth

This prototype demonstrates a local, manual coordination workflow. It does not call AI providers, authenticate users, synchronize devices, encrypt local data, provide a server database, or authorize external actions. Data is stored in the browser's localStorage and can be lost if browser storage is cleared. Use synthetic/non-sensitive information only.

## Manual acceptance tests

1. Open the page; confirm the local-only warning is visible.
2. Create a task with a goal, domain, constraints, and success criteria.
3. Confirm task count increases and the task appears in the active-work list.
4. Open the task workspace and build a handoff prompt.
5. Confirm the prompt includes the task objective, context, success criteria, reviewer role, and review focus.
6. Copy the prompt where clipboard permission is available; confirm graceful fallback when it is not.
7. Paste a synthetic reviewer response and save it.
8. Save comparison notes covering agreement, disagreement, evidence gaps, practical risks, and a falsification test.
9. Record a human decision and next action.
10. Reload the page; confirm records remain available in the same browser profile.
11. Export a JSON backup; inspect that it contains the task and response history.
12. Import the backup into a clean browser profile; confirm records are restored.
13. Import the same backup again; confirm duplicate task IDs are re-keyed rather than overwriting existing records.
14. Try an invalid JSON file and a file larger than 5 MB; confirm import is rejected without corrupting current records.
15. Archive a task; confirm its record remains in the register and is marked archived.
16. Test keyboard-only navigation, mobile layout, zoom/reflow, and screen-reader labels.

## Known gaps before any secure or production claim

- No automated unit, integration, accessibility, or browser test results are attached.
- No authentication, authorization, server-side storage, encryption, cloud backup, or multi-device synchronization.
- No provider adapters, API key vault, cost limits, live model routing, or automated response comparison.
- No append-only audit log or immutable/versioned server record store.
- No formal conflict resolution or multi-user collaboration.
- Browser localStorage is not suitable for sensitive or confidential project records.
- The import path is a prototype and requires stronger schema validation, migration/version handling, and adversarial testing before production use.
- Human decision fields are records only; they do not authorize an external action.

## Next engineering gates

1. Run automated lint, browser, keyboard, accessibility, import/export, and persistence tests.
2. Review the existing GOS-001 project lifecycle, Taskmaster/Command Center prototype, private-core PR, identity baseline, and security baseline. Reuse their contracts rather than creating duplicate registries.
3. Decide the authoritative data store, authentication, authorization, audit-event, backup, and recovery interfaces.
4. Build server-side task and evidence APIs with owner-scoped authorization and schema validation.
5. Add a mock provider adapter, then a single real provider only after secure secret storage, data disclosure, cost controls, revocation, and failure handling are tested.
6. Add independent response comparison and reproducible calculation/evaluation records.
7. Test offline, reconnect, duplicate delivery, provider timeout, rate limits, data export, and restore.
8. Keep production deployment and public release behind explicit founder approval.

## Completion definition

The coordination engine is complete only when the end-to-end workflow is implemented, tested, validated under realistic conditions, recoverable, accessible, privacy-reviewed, and approved for release. A prototype page or a successful demo alone does not meet that standard.
