# GOC-001 — Implementation Plan

## Delivery rule
Build the complete architecture as a map, then implement one testable vertical slice at a time. Keep original prototype, PR #2, and existing Recovery/Taskmaster work intact. All new work stays on `genesis-command-universe-foundation` until reviewed. No merge, production deployment, paid service, external contact, or account mutation without owner approval.

## First usable release (local prototype)
- Command Deck with clearly labeled module states.
- Skyhook capture form for title, description, source URL, category, project association, and priority.
- Local project/task/approval records with add/edit/status updates.
- Activity timeline based on actual local actions, not fabricated live telemetry.
- Export/import JSON backup with schema version and validation.
- Mobile responsive layout, keyboard navigation, visible focus, reduced-motion support, readable contrast.
- Prominent local-only/privacy notice and no secrets in local storage.

## Acceptance tests
1. Open on iPhone-sized viewport and desktop viewport without horizontal overflow.
2. Add, edit, and complete a sample intake record.
3. Reload and confirm local data persists in the same browser.
4. Export backup; clear test data; import backup; verify record restoration.
5. Reject malformed or unsupported backup schema.
6. Verify all controls have labels and keyboard focus.
7. Confirm no network calls, login claims, AI-provider claims, or production controls are represented as active.
8. Confirm status labels distinguish implemented, unvalidated, planned, and blocked.

## Subsequent release gates
### Identity and persistent memory
Choose proven authentication, secure sessions, account recovery, and replaceable database/storage. Test two-user isolation, authorization boundaries, rate limiting, backup restore, data export/deletion, and provider portability before connecting personal records.

### Agent orchestration
Register agents with unique IDs, signed configuration, capability allowlists, scoped credentials, quotas, sandboxing, trace IDs, timeouts, and kill switch. Start with read-only/research and draft creation. Require owner approval for consequential actions.

### Intelligence and foresight
Ingest only consented telemetry. Show source/time, evidence, confidence, limitations, and disagreements. Test false alerts and stale data. Never expose hidden chain-of-thought or claim mind-reading.

### Offline and hardware
Test local event journal, queue replay, duplicate delivery, clock drift, conflict resolution, authentication, firmware provenance, device revocation, and safe rollback. Begin with a non-actuating read-only ESP32 telemetry demonstration before enabling commands.

## Current implementation boundary
This branch's first dashboard is a local browser prototype. It is not secure identity, encrypted vault, cloud sync, live AI, autonomous agent system, live hardware monitor, or production deployment. Do not store secrets or sensitive personal records in it.
