# Genesis Coordination Engine — Existing-System Reconciliation

**Status:** Working reconciliation draft; based on the repository materials inspected on 2026-12-28/29.  
**Purpose:** Prevent duplicate subsystems and define how the coordination engine fits the existing Genesis architecture.  
**Authority:** Founder approval remains required for consequential actions and release decisions.

## Executive finding

The coordination engine must be an orchestration capability inside the existing Genesis Command Universe and GOS-001 operating lifecycle. It must not create a second project manager, identity system, memory store, permission model, or independent source of truth.

The current repository already contains substantial design and prototype work. Some of it is in open draft pull requests or divergent branches, not the main branch. Do not treat draft work as deployed or validated.

## Reconciliation matrix

| Existing work | Existing responsibility | Coordination engine relationship | Required action |
|---|---|---|---|
| GOC-001 Command Universe architecture | System-wide command, event, identity, knowledge, security and recovery boundaries | Parent architecture and shared contracts | Confirm canonical document location/version and align interfaces |
| GOS-001 Operating System | Adaptive project lifecycle, work modes, tasks, approvals, evidence, offline-first behavior and recovery | Owns the human-facing work lifecycle; coordination engine supplies orchestration within it | Reuse GOS project/task/decision/evidence/approval/event records; do not create a competing task system |
| GID-001 Identity research | Separate account, authenticator, person/org claims, device, workload/agent identity and delegated authorization | Provides identities and scoped agent authority | Reuse its identity planes and delegation model; implementation remains unvalidated |
| AI Bridge roadmap | Provider registry, task router, context packager, response normalizer, council review and human approval | Direct design predecessor for model/tool routing | Treat this as the provider integration roadmap; merge compatible requirements by review, not by copying another provider registry |
| Security governance baseline | Least privilege, data protection, audit, backup/recovery, incident response and public-repository rules | Mandatory guardrails across all engine components | Apply before any provider, backend, data, or external-action integration |
| Master engineering backlog | Cross-ecosystem engineering tracks and release gates | Source of implementation sequencing and completion criteria | Update the authoritative backlog only after locating its canonical branch and reconciling duplicates |
| PR #2 private-core foundation (draft) | Proposed private conversation/message schema, per-user RLS, server-side chat function, quotas, local Taskmaster workspace and knowledge templates | Potential existing backend and project-work foundation | Review its exact files, schema, tests, deployment state and ownership boundaries before reusing; no production deployment assumed |
| Main-branch Command Center prototype | Browser-local project/action/research capture and JSON backup | Existing local interface pattern | Reuse concepts and test coverage where appropriate; do not silently replace or merge its records |
| Main-branch AI Bridge page | Manual provider handoff instructions and prompt builder | User-mediated fallback while API bridge is unavailable | Keep truthful manual status; connect to engine only after secure provider adapters exist |
| PR #11 coordination draft | This coordination architecture and local workbench | Proposed orchestration service and first vertical slice | Keep as a draft until reconciliation, testing and owner review gates pass |

## Responsibility boundaries

### GOC-001: system-wide architecture
Owns system-level contracts, service boundaries, event conventions, identity integration, knowledge integration, security and recovery architecture.

### GOS-001: human work lifecycle
Owns how a person captures a goal, plans a project, tracks tasks, adapts the interface, reviews progress, approves work, and accepts completion.

### Coordination engine: orchestration
Owns how a task is decomposed into bounded work, assigned to models/tools/agents, supplied with minimal authorized context, executed, compared, verified, and returned to GOS for human review.

### AI Bridge: provider connectivity
Owns provider-specific adapters, capability/availability/cost metadata, secure credentials, request/response normalization, timeouts, rate limits, and provider revocation.

### GID-001 and security services: identity and policy enforcement
Own identity, workload credentials, permissions, delegation, approvals, audit events, and security controls. The coordination engine consumes these services; it does not invent its own authority system.

### Knowledge and evidence services: durable records
Own canonical documents, project references, provenance, versions, source records, data retention, export, backup, and recovery. The coordination engine references and creates authorized records through these services.

## Canonical end-to-end flow

1. GOS receives the user's goal and creates/updates the canonical project/task record.
2. The coordinator reads task requirements and authorized context from the knowledge service.
3. Policy services determine what data may be used, which models/tools are eligible, and what approvals are required.
4. The router selects a suitable provider/tool based on capability, privacy, cost, latency, availability, and user preference.
5. The context packager sends only task-scoped minimum context and source references.
6. The agent/tool executes within a bounded task identity and permission scope.
7. The response normalizer records output, model/tool version, timestamps, usage/cost, sources, assumptions, and errors.
8. Independent review and deterministic checks identify disagreement, unsupported claims, and test requirements.
9. Practical/common-sense checks surface feasibility, accessibility, safety, fairness, and human-impact concerns.
10. Verification services run reproducible tests and calculations; prediction records compare forecasts with actual outcomes.
11. GOS presents the result, unresolved risks, evidence, and exact approval request to the human owner.
12. The decision and resulting artifact/evidence are stored in the canonical knowledge/event system.
13. The coordinator reports completion only when the relevant GOS acceptance criteria are verified.

## Implementation order

### Gate 1 — Reconciliation
- Confirm authoritative branch and file locations for GOC-001, GOS-001, GID-001, provider registry, memory, tool registry, security and backlog.
- Inspect PR #2 and other open drafts; identify reusable code, schemas and tests.
- Reconcile project IDs and document ownership.
- Produce a dependency map and gap list. Do not merge divergent branches wholesale.

### Gate 2 — Local prototype verification
- Run the manual acceptance tests in `COORDINATION-WORKBENCH-VERIFICATION-PLAN.md`.
- Add automated tests for task creation, response capture, comparison, decisions, persistence, import/export and hostile input.
- Fix accessibility and data-validation defects.
- Keep prototype clearly local-only.

### Gate 3 — Private core service
- Select and review the authoritative backend/data store.
- Implement authentication, resource-level authorization, append-only audit events, schema validation, rate limiting, encryption, backups, and tested restore.
- Reuse existing PR #2 work only after a code/schema/security review and integration test plan.
- No provider secret or private record belongs in the public repository or browser bundle.

### Gate 4 — Mock orchestration
- Implement provider-neutral task and response interfaces.
- Use mock providers to test routing, timeout, retries, error normalization, cost ceilings, cancellation, and policy denials.
- Prove no task can exceed its identity, scope, budget, or approval grant.
- Demonstrate independent review and deterministic validation without live provider spend.

### Gate 5 — One real provider
- Enable one provider only after the founder explicitly configures credentials and reviews data sharing and cost.
- Use non-sensitive test data.
- Prove server-side secret handling, minimal context transfer, usage tracking, rate limiting, revocation, error handling, and audit records.
- Do not claim multiple providers are connected.

### Gate 6 — Second provider and council review
- Add another provider through the same adapter contract.
- Compare response quality, evidence, disagreement, latency, cost and reliability on a fixed evaluation set.
- Measure whether multi-model review improves outcomes; do not equate agreement with truth.

### Gate 7 — Durable data, predictions and domain adapters
- Integrate the shared data envelope and hypothesis/prediction/evaluation records.
- Start with public non-sensitive datasets and controlled device measurements.
- Add domain adapters one at a time with suitable metrics, baselines, permissions and domain review.
- Quantum methods remain a research track until a candidate workload shows a reproducible advantage against a classical baseline.

### Gate 8 — Release validation
- Complete threat model, security tests, accessibility tests, privacy review, provider failure tests, offline/recovery drills, backup restoration, load tests, cost controls, and owner acceptance.
- Confirm legal/data rights and IP classification.
- Release only with explicit founder approval.

## Completion definition

A complete coordination engine must be able to run the canonical end-to-end flow above with durable records, bounded agent identities, enforceable policy, secure provider connectivity, reproducible verification, recovery, accessibility, observable performance, and human approval gates.

A manual handoff page, a local browser prototype, an architecture document, or a successful demo is a useful milestone—not a complete engine.
