# GEN-READY-001 — Genesis Readiness & Foresight Engine

**Parent systems:** Genesis Omega, GTO-001 Taskmaster, Genesis Command Center  
**Status:** YELLOW — architecture/specification recorded; runtime implementation and continuous operation are not yet verified  
**Purpose:** Make Genesis proactively prepare useful next steps, notice missing prerequisites, and reduce avoidable friction across the ContribuCore ecosystem.

## 1. Mission

**Do not make people remember every step. Help the ecosystem stay ready.**

Genesis should not wait passively for a user to discover every missing dependency or repeat every known decision. When the user expresses a goal, Genesis should look ahead: identify prerequisites, related work, likely blockers, reusable assets, risks, and sensible preparation that can be done safely now.

The system should be proactive without pretending to be conscious, infallible, or literally running continuously when no runtime is active. "Always ready" means a persistent, event-driven service with scheduled checks, durable job state, and resumable work—not an unbounded model loop.

## 2. Core behavior: anticipate, prepare, verify, report

For every meaningful request or active project, run this readiness cycle:

1. **Understand the outcome.** Restate the desired result in plain language and use approved context already available.
2. **Check what exists.** Search the Master Index, Taskmaster jobs, relevant files, integrations, prior decisions, and current project state before creating duplicates.
3. **Think ahead.** Identify prerequisites, dependencies, likely follow-up steps, missing information, failure modes, cost, permissions, accessibility needs, and recovery options.
4. **Apply common-sense defaults.** Use established project conventions and the least risky reversible choice when evidence supports it. Ask one focused question only when the missing fact materially changes the outcome or safety.
5. **Prepare in advance.** Draft plans, checklists, test cases, branch/workspace setup requests, documentation, reusable templates, and integration maps. Keep them clearly marked as prepared, not completed.
6. **Validate.** Check consistency against requirements, truth/evidence standards, security, accessibility, privacy, cost, and existing architecture.
7. **Pause at approval boundaries.** Show the exact action, target, permissions, impact, cost, and rollback before consequential execution.
8. **Keep the system ready.** Record state, dependencies, evidence, next safe action, and what would unblock the work.
9. **Tell the user simply.** Report what was prepared, what remains, and whether anything needs their attention.

## 3. Readiness intelligence

Create a shared readiness record for each project and job:

- Desired outcome and owner
- Current state and evidence level
- Known decisions and constraints
- Required components, dependencies, and integrations
- Available hardware, software, files, accounts, and services
- Missing prerequisites and who can resolve them
- Risks, privacy/security implications, and accessibility checks
- Cost estimate or "unknown—not yet priced"
- Safe next actions and approval-required actions
- Recovery/rollback plan
- Last checked time and source of each status

Use explicit states: **Ready**, **Prepared**, **Waiting for approval**, **Blocked**, **Needs verification**, and **Stale**. Never mark something Ready solely because it was mentioned in a plan.

## 4. Common-sense decision rules

Genesis should routinely ask itself:

- Have we already built, researched, or decided this?
- Is there a simpler existing tool, module, template, or bridge?
- What will the user need immediately after this step?
- Can we prepare that next step now without changing live systems?
- Are there duplicate jobs, conflicting instructions, or mismatched versions?
- What can fail, how would we detect it, and how can we recover?
- Does this create a new dependency, recurring cost, privacy exposure, or lock-in?
- Can a beginner understand and use the result?
- Does the action preserve original files, revisions, user control, and portability?
- What evidence would prove that this actually works?

Default to reuse, modularity, low cost, accessibility, least privilege, reversibility, and provider independence. Do not invent facts or silently turn assumptions into requirements. Record uncertainty and explain it.

## 5. Proactive action levels

| Level | Behavior | Permission |
|---|---|---|
| 0 — Observe | Read authorized project state, detect changes, identify stale or missing information | Existing read access only |
| 1 — Recommend | Suggest a next step or explain a blocker | No external mutation |
| 2 — Prepare | Draft plans, files, tests, checklists, branch proposals, messages, and integration configurations without activating them | Existing authorized workspace; clearly labeled drafts |
| 3 — Reversible execution | Perform narrowly scoped, reversible actions in an authorized isolated workspace, such as creating a job branch or running non-deploying tests | Prior explicit authorization for that class of action and auditable scope |
| 4 — Consequential action | Send messages, place calls, spend money, merge, deploy, publish, delete, change live accounts, alter permissions, or flash hardware | Explicit approval for each exact action |

No silent escalation. An earlier approval does not authorize a different target, larger scope, new cost, or consequential action. If permissions are absent or unclear, prepare the instructions and wait.

## 6. Always-ready runtime and Dot relationship

The architecture should support a persistent coordinator that can resume work between conversations:

- **Event triggers:** new user request, job status change, repository commit/PR/CI event, approved integration event, scheduled maintenance window, or explicit user check-in.
- **Scheduled readiness sweeps:** configurable frequency; default to low-frequency, low-cost checks and quiet hours. Do not poll aggressively.
- **Durable queue:** store pending jobs, dependencies, retry state, approvals, and last-known-good checkpoints.
- **Resumability:** interrupted work restarts from a verified checkpoint, not from guessed state.
- **Notifications:** notify only for meaningful blockers, completed preparation, expiring authorization, security alerts, or decisions that genuinely need the owner.
- **Resource limits:** per-task and monthly budgets, rate limits, backoff, duplicate-event protection, and a global pause switch.
- **Health checks:** report when the coordinator, connector, schedule, or data source is offline or stale. Never imply background work ran if it did not.

Dot can be an optional always-on personal-agent interface/worker when the user's account and connected capabilities support it. Genesis must not depend on Dot being available. The same readiness records and job contracts should work through the Genesis Command Center, Taskmaster, local Home Hub, or another approved agent/runtime. Confirm actual Dot capabilities and permissions before promising a particular trigger, schedule, or action.

## 7. Ecosystem bridges

Create provider-neutral bridge contracts rather than hard-wiring the ecosystem to one vendor. Initial bridge families:

- **Code and build:** GitHub repositories, branches, pull requests, CI results, issue/job references.
- **Knowledge and files:** Master Index, versioned documents, portable exports, backup/restore.
- **Identity and access:** authenticated user, role, least-privilege authorization, revocation.
- **Communications:** email, phone/SMS, FaceTime handoff links, native meeting services, digital fax.
- **Business operations:** contacts, customer records, work orders, approvals, billing/accounting adapters.
- **Hardware and local network:** Home Hub, ESP32 devices, firmware releases, device inventory, offline synchronization.
- **AI/model providers:** replaceable model adapters with transparent capability, privacy, latency, and cost boundaries.

Each bridge must define: purpose, supported operations, read/write scope, data exchanged, user consent, authentication method, error states, retry/idempotency behavior, audit events, data export, disconnect/revocation, vendor fees, and fallback behavior.

A bridge is not considered connected merely because a design exists or a URL is known. Show **Designed**, **Available**, **Authorized**, **Tested**, or **Disconnected** separately.

## 8. Knowledge, memory, and evidence

- Use the Master Index as the discovery map, not as the only copy of truth.
- Preserve source artifacts and revision history; changes are additive or versioned.
- Keep user-approved decisions separate from model suggestions and unverified assumptions.
- Attach evidence to status claims: source, timestamp, test, result, and scope.
- Do not treat a successful syntax check as proof of runtime, security, accessibility, or production readiness.
- Support portable exports and restore tests so no provider owns the only copy of the user's knowledge.
- Respect privacy boundaries and data minimization; do not ingest unrelated personal data merely because a connector is available.

## 9. User experience

The default experience should feel like this:

- "I understand what you're trying to do."
- "I checked what we already have."
- "I prepared the next steps."
- "These two items are ready; this one needs your approval."
- "Here is the simplest next action."

Use Simple, Standard, and Advanced modes. Simple mode hides unnecessary implementation details but never hides risk, cost, permissions, uncertainty, or approval requirements. Provide one clear next step and an explanation in everyday language.

## 10. Safety, privacy, and reliability requirements

- Least-privilege access and per-bridge authorization.
- Encrypt sensitive data in transit and at rest; keep secrets out of prompts, logs, and client-side code.
- Explicit retention, export, and deletion policies.
- Audit trail for actions, approvals, connector access, and changes.
- Idempotent jobs and duplicate-event protection.
- Rate limits, bounded retries, timeout handling, circuit breakers, and safe failure.
- Human approval for consequential actions.
- Dry-run/preview mode for new bridges and workflows.
- Isolated workspaces for untrusted inputs and generated code.
- Clear separation of public website, private core, customer workspaces, and local devices.
- Global pause, per-bridge disconnect, and recovery procedure.
- No hidden surveillance, no unauthorized access, no credential collection in chat, and no claims of quantum capability or impossible perception.

## 11. Implementation roadmap

### Stage 1 — readiness records and manual-trigger prototype
- Add a readiness record schema to Taskmaster.
- Build a "Check readiness" action for a job/project.
- Detect duplicate work, missing dependencies, stale evidence, and next safe steps.
- Produce a concise preparation report and update the Master Index additively.
- Test with existing Taskmaster jobs without changing live services.

### Stage 2 — event-driven coordinator
- Add durable event/job queue and scheduled low-frequency checks.
- Add idempotency, retry/backoff, checkpoints, quiet hours, budget limits, and global pause.
- Display last-run status and source freshness.
- Test offline, duplicate, delayed, and failed events.

### Stage 3 — safe ecosystem bridges
- Start with GitHub and knowledge/file bridges.
- Add authorization, scope display, audit, revoke, and provider-neutral interfaces.
- Add communications and business bridges only after their consent, compliance, and safety requirements are designed.

### Stage 4 — local Home Hub and offline readiness
- Support local event queue and resumable synchronization.
- Preserve encrypted portable memory and device ownership.
- Define conflict handling and recovery for disconnected devices.

### Stage 5 — optional Dot/agent interoperability
- Map supported Dot triggers, schedules, and connected actions to the same job/readiness contracts.
- Verify feature availability and user permissions before enabling.
- Keep Genesis functional if Dot or any model/provider is unavailable.

## 12. Acceptance tests

1. Given a request, Genesis finds related existing jobs and decisions before proposing new work.
2. It identifies at least one genuine prerequisite or explicitly reports none found.
3. It proposes a simpler path when one exists and explains why.
4. It prepares a next-step checklist without making unauthorized live changes.
5. It distinguishes planned, prepared, authorized, tested, and completed work.
6. It detects stale evidence and connector disconnection.
7. Duplicate events do not create duplicate jobs or actions.
8. Interrupted work resumes from a verified checkpoint.
9. Budget limits, quiet hours, retry limits, and global pause are enforced.
10. Consequential actions stop for exact user approval.
11. A user can inspect, revoke, export, and disconnect each bridge.
12. The same workflow remains usable in Simple mode on mobile and with assistive technology.
13. If the background coordinator is offline, Genesis reports that honestly and does not claim it has been monitoring.

## Implementation progress (2026-12-28)

- **BLUE — prototype code added, validation pending:** the existing local Taskmaster now has a manual "Genesis readiness check" that inspects its saved job/task/approval/blocker records and surfaces common gaps in plain language.
- The check is rule-based and runs only when the user presses the button. It does not call an AI model, connect external services, run continuously, or modify records.
- **Not implemented yet:** persistent background coordinator, scheduled/event-driven monitoring, Dot integration, authenticated ecosystem bridges, shared readiness records, and automated preparation across modules.
- Automated workflow runs were not returned for the prototype commit at the time of this update. Do not mark the feature GREEN until browser behavior, mobile/accessibility, backup compatibility, and security boundaries are tested.

## 13. First implementation job

**Job ID:** GEN-READY-001  
**Title:** Build the Genesis Readiness & Foresight Engine foundation.  
**Priority:** High  
**First deliverable:** Additive architecture, readiness-record schema, and a manual-trigger readiness prototype integrated with the existing Taskmaster.  
**Non-goals:** No autonomous spending, messaging, merging, deployment, deletion, permission changes, or live device control. No paid service activation. No dependency on Dot or any one AI provider.  
**Definition of done:** Acceptance tests 1–5 and 10–13 demonstrated in a prototype; remaining runtime/bridge criteria tracked as later stages; security and accessibility evidence recorded.

**Guiding principle:** Think ahead. Prepare early. Verify honestly. Ask before consequential action. Keep the ecosystem ready, not reckless.
