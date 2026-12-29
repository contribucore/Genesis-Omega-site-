# Genesis Founder Desk — Accelerator and First-Customer Execution Decision

**Document type:** Executive product decision and delivery specification  
**Status:** APPROVED DIRECTION FOR ISOLATED DEVELOPMENT; not a release, funding, pricing, or customer commitment  
**Assessment date:** 2026-12-28  
**Product name:** Genesis Founder Desk (working name; canonical project ID and brand approval remain pending registry reconciliation)  
**Decision owner:** ContribuCore LLC owner  
**Repository baseline:** `main` at `e6a87da073103e1273e3b8a082b4d1358fc87fc6`

## 1. Executive decision

Concentrate near-term product development on one demonstrable workflow: **Genesis Founder Desk**, a lightweight project-and-evidence workspace for founders and small teams.

Do not build five separate applications. Do not build a broad autonomous agent platform, public Gem marketplace, multi-provider orchestration service, or new memory database as the first commercial milestone.

Instead, combine five business capabilities around one coherent workflow:

1. Opportunity Radar — a researched, eligibility-screened opportunity pipeline.
2. Evidence Factory — claims, decisions, artifacts, test results, and milestones linked to source evidence.
3. Customer Discovery — interview planning, consent-aware notes, recurring-problem analysis, and validation status.
4. Product Factory — project intake, scope, tasks, approvals, deliverables, and export.
5. Resource Optimizer — cost, tool, dependency, and time tracking to keep delivery lean.

These are capability areas within one product/workflow, not five new independent services.

## 2. Why this is the best next move

The existing portfolio assessment already identifies Genesis Command Center / Creator Workflow as the priority software pilot and a fixed-scope small-business website service as a possible near-term cash-flow test. The zero-budget launch kit explicitly says the service is a proposal and that intake, payment, automation, and customer accounts are not connected.

The repository also contains substantial but separate draft work:
- PR #9: GOS-001A adaptive Mission Control.
- PR #10: GOS-001B durable local memory and recovery, based on GOS-001A.
- PR #11: Genesis Intelligence Coordination Layer design and local workbench.
- PR #2: private-core and Taskmaster/backend proposal.
- PR #3 and #6: Command Universe and data-recovery work.

These pull requests are not interchangeable, and their presence does not mean their features are merged into `main`, integrated, or production-ready. Preserve their histories and review each independently.

The business opportunity is to make the smallest useful workflow operate end-to-end, then use it to collect real customer evidence and support accelerator applications.

## 3. Target user and problem hypothesis

**Initial target segment:** solo founders, very small businesses, creators, and small project teams who coordinate work across documents, chats, task lists, AI tools, and funding/opportunity research.

**Problem hypothesis:** important context, decisions, tasks, evidence, and next steps become scattered. Founders repeat research, lose the reason behind decisions, struggle to prove progress, and spend time assembling applications or status reports.

**This is a hypothesis, not validated demand.** Do not describe it as a proven market problem until discovery interviews and pilot behavior support it.

### Customer discovery questions

Ask about recent real behavior, not whether someone likes Genesis:
- Tell me about the last project or application where work was scattered.
- What information did you have to find or recreate?
- What was delayed, missed, or repeated?
- What tools did you use, and what do you pay for them?
- How do you currently prove progress to a partner, funder, or customer?
- What information would you refuse to put into a tool like this?
- What would make you switch from your current process?
- What measurable result would make this worth paying for?

Record consent, avoid unnecessary personal information, and do not collect passwords, payment data, health records, government identifiers, or confidential customer data in the first pilot.

## 4. Minimum viable product — one complete workflow

The first release candidate must support this single journey:

**Create project → define outcome → break into tasks → record decisions → attach evidence → request human approval → produce a status/evidence report → export the complete project record → restore it.**

### MVP must-have

- Project identity, title, purpose, owner, status, and created/updated timestamps.
- One plain-language outcome and a small set of milestones/tasks.
- Task status, owner/assignee field, due-date field, and completion notes.
- Decision log with options, rationale, approver, and date.
- Evidence records with title, source/reference, date, evidence status, related claim, and project link.
- Human approval state for defined consequential steps.
- A dashboard that shows completed, blocked, overdue, and awaiting-approval work.
- Validated export and restore using a documented, versioned format.
- Visible limitations, error states, and recovery instructions.
- Synthetic demo data that can be reset without affecting real project records.

### Defer until the MVP proves useful

- Live multi-provider AI orchestration.
- Autonomous external actions.
- Multi-user collaboration and complex roles.
- Paid subscriptions, billing, and customer portals.
- Marketplace or third-party Gem installation.
- Automatic scraping or mass outreach.
- Complex analytics and predictive scoring.
- Hardware and mesh-network integration.
- Claims of encrypted vault, secure cloud sync, or cross-device continuity.

The first version should use existing local prototype work and approved foundations where technically appropriate. Do not create a second canonical memory store. Do not connect sensitive customer or company records until identity, authorization, encryption, backup, retention, and recovery boundaries have been designed and tested.

## 5. Reuse map — avoid duplicate systems

| Need | Reuse / dependency | Integration rule |
|---|---|---|
| Adaptive mission and task lifecycle | GOS-001A / PR #9 | Treat as a draft dependency until review, CI, manual device acceptance, and merge decision are complete. |
| Revisions, journal, backup, recovery | GOS-001B / PR #10 | Reuse its model only after verifying migration and recovery behavior; do not create parallel revision stores. |
| AI task coordination and handoff | GICL / PR #11 and AI Bridge documents | Start with manual handoff or mock adapter; no live API until private backend and secret controls are ready. |
| Private identity, access, and server operations | Private Core / PR #2 | Do not treat the draft as deployed; require security review and isolated environment validation. |
| Evidence and project governance | Existing project status, QA audit, change-control and architecture documents | Link to existing records and preserve provenance; do not duplicate the master index. |
| Opportunity and customer pipeline | Existing business plans and market-validation documents | Start with manually verified records and source dates; automate only after the workflow is reliable. |

Before integration, reconcile project IDs, canonical record schemas, field names, event names, ownership metadata, and version rules. Where a conflict exists, record the conflict and proposed resolution rather than silently renaming or migrating records.

## 6. The five capability areas — practical first versions

### A. Opportunity Radar

First version: a manually researched opportunity register with:
- program name and official source;
- location/eligibility;
- application deadline and checked date;
- funding type, award range if verified, equity/dilution terms;
- application requirements;
- fees, travel, time and reporting obligations;
- fit assessment and reason;
- next action and owner.

No automated application submission. No opportunity is marked eligible until requirements are checked against the company's actual status.

### B. Evidence Factory

First version: a claim-to-evidence ledger:
- claim or milestone;
- status: proposed, built, tested, verified, released;
- evidence reference and date;
- test environment and commit/version where relevant;
- limitations and unresolved defects;
- human reviewer and approval.

Every pitch-deck claim must point to an evidence record. A passing automated test does not prove customer demand, security, accessibility conformance, or production readiness.

### C. Customer Discovery

First version: interview plan, consent record, structured notes, problem tags, and a weekly summary of repeated patterns. Store minimal notes and avoid sensitive personal details. Do not interpret compliments, survey enthusiasm, page views, or social likes as proof of willingness to pay.

### D. Product Factory

First version: the end-to-end project workflow described in Section 4, with reusable templates for product tests, customer pilots, accelerator applications, and delivery checklists.

### E. Resource Optimizer

First version: a simple per-project cost and dependency ledger:
- software/services and current price source/date;
- free-tier limits and likely overage;
- estimated and actual usage;
- build and support hours;
- device/storage requirements;
- export and vendor lock-in risks;
- lower-cost alternative;
- decision and review date.

Never connect a paid service or incur spending without explicit owner approval.

## 7. Accelerator readiness package

Prepare an evidence-backed package, not a speculative pitch:
1. Founder and company overview with ownership facts checked.
2. Specific customer problem and interview evidence.
3. Working product demonstration with synthetic data.
4. Product architecture and privacy/security boundaries.
5. Competitor alternatives and differentiation.
6. Pilot results: task completion, time saved, repeat usage, errors avoided, and user feedback.
7. Business model hypothesis and delivery economics.
8. Milestones, budget, and use of funds.
9. Risks, limitations, and regulatory/legal questions.
10. Clear funding/mentorship ask.

Do not claim revenue, customers, partnerships, grants, intellectual-property registrations, security certification, or product capabilities unless supported by records. Do not promise equity terms or make an accelerator commitment without owner approval.

## 8. Measurable gates

### Gate 0 — Foundation reconciliation
- Confirm canonical project IDs and current branch/PR state.
- Inspect code and schemas in the relevant draft PRs.
- Record conflicts, dependencies, and merge order.
- Confirm no duplicate memory or audit systems are introduced.

### Gate 1 — Working local demo
- A new user can create a synthetic project and complete the full workflow.
- Reload preserves the expected records.
- Export validates and contains the complete project history.
- Restore succeeds in a clean browser profile without corrupting existing data.
- Invalid, oversized, duplicate, and unsupported-version imports are rejected safely.
- Every visible control has a tested behavior.
- Keyboard, mobile viewport, and screen-reader review is recorded.

### Gate 2 — Real customer discovery
- Complete at least 10 qualified conversations before setting a public price.
- Record actual current workarounds and costs.
- Identify repeated problems and disconfirming evidence.
- Obtain at least 3 suitable pilot candidates only if discovery supports proceeding; no invented commitments.

### Gate 3 — Pilot usefulness
- At least 3 pilot users, if recruited with consent, complete the target workflow more than once.
- Measure task completion, repeat use, time-to-report, data export/restore, support effort, and user-reported value.
- Capture defects and revise scope.
- Do not interpret pilot participation as a paid customer unless money is actually received.

### Gate 4 — Accelerator package
- Every quantitative or capability claim links to evidence.
- Costs and use-of-funds are transparent.
- Program eligibility, deadlines, fees, equity terms, and obligations are checked from official sources.
- Founder reviews and approves the final application.

Targets above are proposed acceptance thresholds, not achieved results or guarantees.

## 9. Delivery sequence — parallelize research, not risky integration

**Workstream 1 — Foundation QA:** resolve GOS-001A CI coverage, review GOS-001B tests, inspect merge conflicts, and complete device/accessibility acceptance.

**Workstream 2 — Product specification:** finalize the Founder Desk data model, workflow states, screen map, import/export contract, and acceptance tests.

**Workstream 3 — Business evidence:** prepare the discovery script, interview tracker, opportunity register, and accelerator eligibility matrix.

**Workstream 4 — Demonstration:** use synthetic records to implement and test the minimum workflow. Keep it isolated from production and private customer data.

Run these workstreams in parallel where they do not depend on unfinished identity, security, or memory foundations. Do not parallelize competing schema or database implementations.

## 10. Release, security, and owner-control boundaries

- Development occurs on a dedicated branch and is reviewed through a pull request.
- Do not merge into `main`, deploy publicly, change live accounts, or alter production data without explicit approval.
- No credentials, API keys, customer records, or sensitive personal information in the public repository or local-only demo.
- No live AI provider until server-side credentials, scoped context sharing, usage limits, audit, disconnect, and privacy controls are implemented.
- No external publication, bulk messaging, payment, legal acceptance, licensing, ownership transfer, or spending without explicit owner approval.
- Preserve originals, versions, failed tests, and superseded decisions.
- Record test environment, exact commit, expected/actual result, evidence, and unresolved limitations.

## 11. Current truthful status at decision time

- Public static site: deployed; full route/browser/accessibility verification remains open.
- GOS-001A: conflict-free draft candidate [PR #13](https://github.com/contribucore/Genesis-Omega-site-/pull/13), based on the current Command Universe foundation. Final tested head `0864876b63abb3e4e5a561a6bb1a59b1b1492616` passed structural validation and all **12 Playwright tests** in both push run [#52430974074](https://github.com/contribucore/Genesis-Omega-site-/actions/runs/52430974074) and pull-request run [#52430976672](https://github.com/contribucore/Genesis-Omega-site-/actions/runs/52430976672). The earlier failing unreadable-workspace test was a race with initial IndexedDB seeding; the application now reports successful durable startup and the test waits for that state. Original PR #9 is preserved as a superseded draft because its workflow file conflicts with the target branch.
- GOS-001B: updated conflict-free draft candidate [PR #15](https://github.com/contribucore/Genesis-Omega-site-/pull/15), layered on PR #13. Final tested head `efda3506b9f2841a5b4d08c1b7eb83ce320e4cc3` passed structural validation and all **31 Playwright tests** in push run [#52431088997](https://github.com/contribucore/Genesis-Omega-site-/actions/runs/52431088997) and pull-request run [#52431112719](https://github.com/contribucore/Genesis-Omega-site-/actions/runs/52431112719). Original PR #10 and first rebase PR #14 are preserved as superseded drafts. Manual iPhone Safari, Chromebook, assistive-technology, repeat-offline, real storage-quota, and second-device restore tests remain open.
- GICL: PR #11 describes a local manual-handoff workbench and design; live provider connection and its test gates remain incomplete.
- Private Core / Taskmaster: PR #2 is a draft proposal; no live private backend is assumed.
- Founder Desk: accelerator execution plan is proposed in PR #12; the product workflow is not yet implemented or customer-validated.
- Customer demand: not yet validated.
- Revenue: no customer revenue is evidenced by this plan.
- Accelerator acceptance: not achieved or guaranteed.

The automated runs above are Chromium CI results, not manual device validation, a security certification, or production-readiness evidence. Re-check branch heads, PR states, and CI before relying on these snapshots.

## 12. Executive conclusion

The fastest credible path is one small, complete, recoverable Founder Desk workflow backed by honest evidence and customer discovery. The system earns the right to become larger by proving it helps real people finish real work.

**Decision:** prioritize the Founder Desk workflow and accelerator evidence package; reuse existing Genesis foundations; keep the five capabilities as integrated work areas; defer broad autonomy, marketplace, and multi-provider production orchestration until the core workflow and trust boundaries pass their gates.
