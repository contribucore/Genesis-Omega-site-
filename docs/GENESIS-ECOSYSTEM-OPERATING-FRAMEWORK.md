# GEOF-001 — Genesis Ecosystem & Operations Framework

**Status:** BLUE — documented operating design; implementation is staged and must be verified.
**Owner:** ContribuCore LLC
**Applies to:** Genesis Omega projects, software, research, hardware, business operations, creative work, and community initiatives.
**Purpose:** Make work easier to start, safer to complete, easier to verify, and reusable without repeating setup or losing knowledge.

## 1. Operating promise

A request should be stated once in plain language. Genesis should help turn it into a scoped job, retrieve relevant prior knowledge, prepare a plan, assign suitable specialist roles, create reviewable work, test it, request approval where required, deliver it, and preserve the result.

The owner should not have to repeatedly explain the same project, find the same files, reconstruct previous decisions, or guess what remains unfinished.

**Operating principle:** Build it once. Document it. Reuse it. Improve it. Never make the owner solve the same problem twice.

This framework describes the intended system. It does not claim that autonomous agents, live integrations, persistent memory synchronization, or 24/7 monitoring are already operational.

## 2. Shared lifecycle

Every job follows this lifecycle:

1. **Intake** — capture the request in plain language.
2. **Understand** — clarify the desired outcome, audience, constraints, and definition of done.
3. **Retrieve** — search the project index, prior decisions, files, tools, and known lessons.
4. **Plan** — create scope, tasks, dependencies, risks, budget, and acceptance criteria.
5. **Assign** — select specialist roles and identify accountable reviewers.
6. **Build** — work in an isolated, reviewable branch or workspace.
7. **Verify** — test functionality, security, accessibility, factual accuracy, and maintainability.
8. **Approve** — obtain owner approval for consequential actions.
9. **Deliver** — provide the artifact, instructions, evidence, known limitations, and next step.
10. **Preserve** — archive the approved result, source files, revisions, test evidence, and lessons.
11. **Improve** — convert reusable learning into templates, tools, and better workflows.

No stage is silently skipped. If a stage is not applicable, record why.

## 3. Five foundational engines

### 3.1 Genesis Job Engine
Converts a request into a uniquely identified job with an owner, objective, scope, priority, constraints, dependencies, status, and completion criteria.

### 3.2 Genesis Workflow Engine
Coordinates the lifecycle, task dependencies, handoffs, approvals, retries, and escalation. It should show the owner what is happening and what is waiting.

### 3.3 Genesis Knowledge Engine
Finds and preserves source material, decisions, designs, code, research, revisions, test evidence, failures, and lessons. It must preserve originals and never silently overwrite valuable work.

### 3.4 Genesis Quality Engine
Defines acceptance criteria before production and checks the result against them. It records what was tested, how it was tested, the outcome, and what remains unverified.

### 3.5 Genesis Permission Engine
Enforces role-based permissions, isolated workspaces, approval gates, audit records, and least privilege. Agents cannot grant themselves authority.

## 4. Specialist team model

Specialists are roles, not a claim that separate autonomous agents are already deployed. A role may be performed by a person, an AI model, or a connected tool, subject to permissions and verification.

Core roles:
- Chief Architect — system-wide design and integration.
- Project Manager — scope, schedule, dependencies, and status.
- Research Engineer — source discovery, evidence, and uncertainty.
- Software / AI Engineer — application logic, models, and integrations.
- Computer / Hardware Engineer — electronics, firmware, physical systems, and test plans.
- UX/UI Designer — usability, interaction, and accessible design.
- Graphic Designer — visual identity and production assets.
- Database Engineer — data model, migrations, backups, and portability.
- Cybersecurity Engineer — threat modeling, permissions, privacy, and security review.
- QA Engineer — test plans, regression tests, and acceptance evidence.
- DevOps Engineer — build, deployment, monitoring, and recovery.
- Documentation Engineer — user guides, architecture records, and change history.

A job may use only the roles it needs. Every job must still have a clear accountable owner and an independent quality/security review when risk warrants it.

## 5. Permission levels and approval gates

| Level | Allowed activity | Boundary |
|---|---|---|
| 0 | Read approved project materials | No changes |
| 1 | Research and analyze | No external commitments |
| 2 | Create drafts, plans, and files | Keep changes reviewable |
| 3 | Modify isolated development branches | No production release |
| 4 | Run approved tests or staging workflows | No unapproved live impact |
| 5 | Production or consequential execution | Explicit owner approval required |

Explicit approval is required before spending money, enabling paid APIs, contacting external parties, sending messages, publishing or deploying to production, changing live accounts or permissions, flashing hardware, deleting or overwriting valuable data, filing legal documents, or disclosing sensitive information.

Approval must describe the exact action, target, expected effect, cost (if any), and rollback or recovery plan. Silence is not approval.

## 6. Standard job record

Every project and task should have a durable record with:

- Unique ID and title
- Request and intended outcome
- Owner and accountable lead
- Created/updated dates
- Priority and status
- Scope and exclusions
- Relevant prior decisions and source links
- Requirements and acceptance criteria
- Task breakdown, dependencies, and assigned roles
- Tools, versions, and access required
- Budget estimate and cost authorization status
- Risk, privacy, security, and accessibility review
- Work artifacts and revision history
- Tests performed and evidence
- Decisions, approvals, and approver
- Known limitations and unresolved questions
- Delivery instructions
- Backup/recovery location
- Lessons learned and reusable components

Use plain language. Do not store passwords, API keys, access tokens, or other secrets in job records.

## 7. Standard project folder

Use a consistent, searchable structure where practical:

```
PROJECT-ID/
  00-README.md
  01-INTAKE/
  02-RESEARCH/
  03-ARCHITECTURE/
  04-DESIGN/
  05-SOURCE/
  06-TESTS/
  07-SECURITY-AND-PRIVACY/
  08-DECISIONS/
  09-RELEASES/
  10-DOCUMENTATION/
  11-ARCHIVE/
```

Keep originals immutable. Save revisions as new versions or commits. Record source, author/agent, date, and reason for changes. Deduplicate by indexing and linking; do not delete originals merely because they appear similar.

## 8. Evidence and status language

Use the ContribuCore status system consistently:

- **GREEN — Verified:** tested with recorded evidence in the stated environment.
- **BLUE — Implemented, not fully validated:** work exists, but required tests or live verification remain.
- **YELLOW — Research/design:** proposed, investigated, or planned; not implemented.
- **RED — Blocked/unsafe:** unresolved blocker, unacceptable risk, or failed requirement.

Never describe a proposal as built, a code change as live, a passing static check as end-to-end validation, or a draft as published. Every status claim should name its evidence and environment.

## 9. Definition of done

A job is complete only when:
- The requested outcome and acceptance criteria are met.
- Required tests have passed and evidence is recorded.
- Security, privacy, accessibility, and factual risks are addressed.
- Known limitations and remaining risks are disclosed.
- The owner has approved any required consequential action.
- Deliverables and usable instructions are provided.
- Source materials, decisions, revisions, and lessons are indexed and preserved.
- A recovery or rollback path exists when the work can affect live systems.

If a requirement cannot be met, deliver a clearly labeled partial result rather than claiming completion.

## 10. Reusable opportunity loop

Genesis should proactively identify useful improvements through the approved GPO-001 cycle:

**Observe → Identify → Verify → Propose → Develop → Test → Present → Learn**

It may research, prepare drafts, and build/test in approved isolated environments. It must not spend, contact, publish, deploy, change live systems, or perform destructive actions without the required owner approval.

Opportunity proposals should include the problem, evidence, expected benefit, effort, cost, risks, dependencies, and a small first experiment.

## 11. Knowledge preservation and library rules

- Preserve all valuable originals and revisions.
- Maintain a master index with stable IDs, titles, dates, source locations, and status.
- Record failed experiments and what they taught us.
- Keep verified backups and periodically test restoration.
- Separate source evidence from conclusions and hypotheses.
- Track tools and capabilities separately from tool limitations and access requirements.
- Keep an architecture decision log explaining what was chosen, why, alternatives considered, and what would trigger reconsideration.
- Do not assume that a chat transcript, local browser storage, public website, or Git repository alone constitutes a complete synchronized knowledge system.

## 12. Initial implementation sequence

1. **Document the operating standard** — this framework, job template, decision log, and master index conventions.
2. **Make the owner launchpad useful** — one start point for projects, status, approvals, documentation, and tests.
3. **Stabilize the private core** — validate authentication, database migrations, ownership rules, quotas, secrets handling, and recovery in a real test environment.
4. **Build the job and workflow records** — durable job IDs, task states, handoffs, and approval history.
5. **Connect the knowledge index** — search prior work and preserve revisions without destructive deduplication.
6. **Add specialist workflows** — reusable research, engineering, design, security, QA, and delivery checklists.
7. **Add quality automation** — non-deploying checks first; staging tests next; production only after explicit approval.
8. **Add proactive operations** — monitoring and scheduled briefings only after reliable permissions, logging, alerting, and recovery are in place.

Each step must have its own acceptance criteria and evidence. Do not hold the public site or private backend out as operational capabilities they do not yet provide.

## 13. First reusable templates to create

- Job intake and project brief
- Task breakdown and dependency tracker
- Architecture decision record
- Research evidence ledger
- Risk / privacy / security review
- Test plan and test report
- Owner approval record
- Delivery and handoff checklist
- Incident and recovery report
- Lessons-learned record
- Tool and capability register
- Master project and knowledge index

## 14. Current implementation boundary

The existing Genesis private-core foundation is being prepared on a review branch and pull request. The documented SQL migrations, Edge Function, setup guide, and CI workflow are not proof of a live operational backend. They still require code checks, database migration validation, two-user authorization tests, quota tests, integration tests, backup/restore verification, and owner-approved deployment.

Keep the pull request in draft until required checks and review are complete. Do not merge, deploy, enable paid usage, or change production state without explicit approval.

## 15. Guiding test

For every new process, ask:

1. Can the owner explain the goal once?
2. Can Genesis find the relevant prior work?
3. Can the work be broken into clear, manageable steps?
4. Can each step be assigned to a suitable role?
5. Can progress and blockers be seen without technical guesswork?
6. Can the result be tested and independently reviewed?
7. Are approvals and costs clear before action?
8. Can the finished work be reused without starting over?

If not, improve the process—not the owner's workload.
