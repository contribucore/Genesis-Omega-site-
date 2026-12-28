# GTO-001 — Genesis Taskmaster & Organizer Implementation Plan

**Status:** BLUEPRINT / not yet an operational autonomous service  
**Owner:** ContribuCore  
**Authority:** Owner-governed; no self-granted permissions

## Purpose
Turn plain-language goals into organized, reviewable jobs and carry each job through planning, permitted work, testing, owner review, delivery, and knowledge preservation.

## First release: local Command Center module
The first usable release is a browser-based organizer. It can create and edit local job records, tasks, blockers, approvals, and completion notes; filter and review them; and export/import a versioned JSON backup. It does not claim multi-device sync, AI execution, background monitoring, or server persistence.

## Job lifecycle
1. Intake — capture requested outcome, requester, constraints, and urgency.
2. Understand — record assumptions and ask only essential clarifying questions.
3. Retrieve — find existing project files, decisions, and prior work.
4. Plan — define scope, deliverables, dependencies, acceptance criteria, and risks.
5. Assign — identify specialist roles and accountable human/agent contributors.
6. Build — perform only work allowed by the permission level.
7. Verify — run documented checks and retain evidence.
8. Approve — request explicit owner approval for gated actions.
9. Deliver — provide usable files, instructions, limitations, and next steps.
10. Preserve — retain original and revised artifacts, update the index and lessons.

## Required records
- Job: unique ID, title, requested outcome, status, priority, owner, dates, scope, constraints, project link.
- Task: unique ID, job ID, description, assigned role, status, dependencies, acceptance criteria, evidence.
- Blocker: description, impact, owner, resolution path, date raised.
- Approval: exact action, reason, cost, risks, affected systems, rollback, decision, approver, timestamp.
- Completion: deliverables, acceptance results, tests actually run, limitations, handoff, archive/index references.

## Permission levels
- 0 Read approved materials.
- 1 Research and summarize.
- 2 Create drafts and files in approved workspace.
- 3 Modify isolated development branches.
- 4 Run approved non-production tests/staging actions.
- 5 Production, external, financial, destructive, legal, or device actions only after explicit owner approval for the specific action.

Agents cannot grant themselves authority, approve their own high-risk actions, or mark unverified work GREEN.

## First-release acceptance criteria
- Mobile-first layout and plain-language labels.
- Create, view, edit, and status-track jobs and tasks.
- Link tasks to jobs and display blockers/approval requests.
- Keep records in local browser storage with visible storage warning.
- Export a backup and validate an import before changing existing data.
- No secrets or sensitive customer/financial data requested.
- Keyboard-operable controls, visible focus, semantic labels, and responsive layout.
- Clear notice that records are local to this browser/device and not synced.
- No external actions, automatic deployment, or AI calls.

## Later stages
1. Add private authenticated persistence after Supabase state and migrations are verified.
2. Add audit events, user export/deletion, backup/restore and account-isolation tests.
3. Add authenticated server-side AI task planning with quotas, timeouts, and approval gates.
4. Add specialist orchestration with isolated workspaces, independent QA, and evidence trails.
5. Add optional integrations one at a time with explicit scopes and revocable credentials.

## Release gates
Do not merge or deploy until the CI check passes, the UI is reviewed on mobile and desktop, data export/import is tested, security/accessibility checks are recorded, and the owner approves the exact release. No Supabase migration is implied by this plan.
