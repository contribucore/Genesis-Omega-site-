# GTO-001A — Universal Taskmaster Simplification & One-Click Development Workflow

**Parent system:** GTO-001 Genesis Taskmaster & Organizer  
**Status:** YELLOW — approved design direction; implementation not yet validated  
**Owner:** ContribuCore LLC  
**Target branch:** `genesis-private-core-foundation`  
**Purpose:** Remove unnecessary technical steps so a beginner can describe a goal once and follow a clear, safe path from request to verified delivery.

## 1. The promise

**People describe what they want. Genesis handles the organizing.**

A person should not need to understand Git, branches, commits, pull requests, terminals, APIs, deployment pipelines, or specialist terminology to participate in an approved project.

The Taskmaster should translate technical operations into plain-language choices and automate repeatable, low-risk steps. Advanced controls remain available but are never required for ordinary use.

This is a design target, not a claim that the automation already exists.

## 2. One simple user journey

1. **Tell Genesis what you want.** Text, voice, or a guided form. Ask only for missing information that materially affects safety or scope.
2. **Genesis prepares the job.** It finds related work, creates a job ID, summarizes the goal in plain language, and proposes a short plan.
3. **You review the plan.** Show what will change, what will not change, expected cost, permissions needed, and how to undo it.
4. **Press “Start work.”** Taskmaster creates or reuses the correct isolated workspace and connects it to the job.
5. **Genesis does the setup.** It creates the development branch, links the job to the branch, prepares the checklist, and runs safe initial checks.
6. **You see progress.** One screen shows what is done, what is happening, what needs a decision, and what is blocked.
7. **Press “Review my work.”** Genesis opens a plain-language preview with changes, test results, risks, and limitations.
8. **Approve the exact next step.** Merge, publish, deploy, spend, send, delete, change live settings, or other consequential actions require explicit approval.
9. **Taskmaster finishes the handoff.** It records the result, preserves revisions and evidence, updates the index, and gives one simple next step.

## 3. Branch connection — make GitHub nearly invisible

### Desired owner experience

The owner should see:
- **Start a new job**
- **Continue existing work**
- **Review changes**
- **Approve next step**

They should not have to manually create a branch, copy a branch name, open a terminal, or figure out how to connect a pull request.

### Behind-the-scenes workflow

1. Confirm the selected repository and base branch using an authorized GitHub connection.
2. Search for an existing job branch or pull request to avoid duplicate work.
3. Generate a predictable branch name from the job ID, for example `task/GTO-001A-0042-accessible-setup`.
4. Create the branch from the verified base commit, or reuse the exact existing branch after checking its head and status.
5. Store repository, base branch, branch name, base SHA, current head SHA, job ID, and pull-request URL in the job record.
6. Create a draft pull request when there are reviewable code changes and link it to the job.
7. Run non-deploying CI checks automatically.
8. Present the preview, changed files, checks, and approval needs in the Taskmaster.
9. Keep merge and deployment separate approval actions.

### Safe connection and recovery rules

- Use an authorized GitHub App or OAuth connection with the minimum repository permissions needed; never ask a user to paste a personal access token into chat or a public page.
- Explain the requested permissions in plain language before authorization.
- If access is missing, show one **Connect GitHub** action and a short explanation. Do not expose API jargon.
- If connection is declined, keep the job as a documented plan and offer manual export; do not repeatedly prompt.
- Never guess a repository, base branch, branch head, or commit SHA.
- Never force-push, overwrite, delete, or merge to resolve a conflict automatically.
- If a branch already exists, inspect it and ask before reusing it when ownership or purpose is ambiguous.
- On conflicts, show a plain-language explanation and offer a safe resolution plan.
- Preserve all original files and revisions.
- Never merge or deploy just because CI passes. Owner approval remains required.
- Do not connect public website deployment to private-core development by accident.

## 4. Taskmaster interface — four screens, not twenty

### A. Home
Show only:
- Continue where I left off
- Start something new
- Waiting for my approval
- Blocked work
- Recently completed

### B. Job
Show:
- Goal in plain language
- Progress and next action
- Task list with responsible role
- Files and branch connection
- Blockers and decisions
- Cost and permission status

### C. Review
Show:
- What changed, in ordinary language
- Before/after preview where possible
- Tests that actually ran and their results
- Security and accessibility findings
- What is not tested yet
- Approve, request changes, or pause

### D. Help
Offer:
- Explain this simply
- Show me one step at a time
- Read this aloud / voice guidance
- Contact a human / request assistance
- Change to Simple, Standard, or Advanced mode

## 5. Accessibility and inclusion acceptance criteria

- Mobile-first, responsive layout; works on iPhone Safari and Chromebook browsers.
- WCAG 2.2 AA target, with manual assistive-technology testing.
- Plain language; explain technical words only when useful.
- Keyboard-only, screen-reader, voice-control, switch-access, and touch support.
- Large, clearly named controls; visible focus and predictable navigation.
- Captions and text alternatives for audio/video instructions.
- Adjustable text size, contrast, spacing, and reduced motion.
- Simple mode contains no required GitHub terminology.
- No color-only status indicators; use text and icons as well.
- Low-bandwidth mode and resumable work where feasible.
- Save drafts safely and explain whether they are local or synced.
- Do not require users to disclose a disability to use accessibility features.
- Test with people who have different abilities, reading levels, devices, and technology experience.

## 6. Automation levels

| Level | Taskmaster may do | Approval |
|---|---|---|
| A — Explain | Explain, summarize, plan | No external action |
| B — Prepare | Create drafts, job records, checklists | User can review |
| C — Workspace | Create isolated branch, files, draft PR, run safe CI | Authorized GitHub connection; no production effect |
| D — Staging | Run approved test/staging workflows | Explicit scope and approval |
| E — Consequential | Merge, deploy, spend, send, delete, change live accounts, flash hardware | Explicit approval for each exact action |

The system must show the current level and never silently escalate it.

## 7. Taskmaster intelligence and reusable job templates

Every incoming request should be classified into one of a small set of job types:
- Build or change software
- Research and verify
- Design or improve accessibility
- Business operations
- Hardware and firmware
- Communications and integrations
- Documentation and knowledge preservation
- Troubleshooting and recovery

For each type, reuse a tested checklist. Ask only for details that cannot safely be inferred from prior approved context. Reuse prior decisions and files rather than asking the owner to repeat them.

## 8. Status and progress language

Use human-readable labels alongside the ContribuCore evidence colors:
- **Ready to start**
- **Being prepared**
- **In progress**
- **Waiting for you**
- **Blocked — here's why**
- **Testing**
- **Ready to review**
- **Completed — evidence attached**

Do not call a job complete merely because a task was checked off. Completion requires the parent GTO-001 definition-of-done and evidence standard.

## 9. Implementation stages

### Stage 1 — simplify the existing local prototype
- Preserve current Taskmaster prototype and original.
- Add a plain-language guided intake.
- Add four-screen navigation and clear progress.
- Add “Explain this” and one-step-at-a-time guidance.
- Improve local backup validation, import preview, and storage error handling.
- Clearly label local-only data and warn before device changes.
- Add tests for forms, job/task lifecycle, backup/restore, keyboard navigation, and malformed data.

### Stage 2 — connect jobs to GitHub safely
- Implement GitHub App/OAuth authorization with least privilege.
- Create a repository picker showing only authorized repositories.
- Provide one-click create/reuse branch.
- Link branch, commit, job, and draft PR.
- Detect stale branches and conflicts.
- Run CI and display checks in the Taskmaster.
- Keep merge and deploy separate and approval-gated.

### Stage 3 — authenticated shared Taskmaster
- Validate private-core migrations, authentication, RLS, and two-account isolation first.
- Add persistent job/task records, event history, user export/deletion, backup and restore.
- Support multiple devices without exposing private jobs to public visitors.
- Preserve data portability and provider replacement.

### Stage 4 — guided specialist workflows
- Add research, engineering, design, security, QA, and documentation role checklists.
- Use independent reviewers for higher-risk work.
- Keep model and provider adapters replaceable.
- Add clear cost limits and usage visibility before any paid model use.

### Stage 5 — one-click integrations
- Add optional connections for email, phone, video, fax, storage, and business services one at a time.
- Explain permissions and data access in plain language.
- Support revoke/disconnect and provider replacement.
- Require owner approval for messages, calls, publishing, payments, and live changes.

## 10. Acceptance tests — what proves it is easier

A first-time user with no Git knowledge must be able to:
1. Describe a small software improvement in plain language.
2. Understand the proposed plan and what it will affect.
3. Connect an authorized repository without copying tokens.
4. Start work without manually creating a branch.
5. See the correct branch and job connected automatically.
6. Understand progress and blockers.
7. Review actual changes and test evidence.
8. Pause or request help without losing work.
9. Approve or decline the next consequential action.
10. Find the completed job and its preserved records later.

Run the same task with keyboard-only access, screen reader, mobile touch, and Simple mode. Record task success, time, errors, and user feedback. Do not claim universal usability until representative people have tested it.

## 11. First active job

**Job ID:** GTO-ACCESS-0001  
**Title:** Simplify Taskmaster and make branch-based development accessible to everybody.  
**Priority:** High  
**Outcome:** A first-time, nontechnical user can start a job, connect an authorized repository, open an automatically prepared isolated branch, review progress, and understand the approval step without manual Git operations.  
**First deliverable:** An additive design and implementation plan, followed by a tested improvement to the existing Taskmaster prototype.  
**Non-goals:** No automatic merge, production deployment, paid API activation, destructive cleanup, or public-site changes.  
**Definition of done:** All ten acceptance tests in Section 10 are demonstrated with evidence; mobile, keyboard, screen-reader, security, and backup checks are recorded; owner reviews the exact changes before merge or deployment.

## 12. Truth and limitations

- This document is a design and implementation specification, not proof of a live one-click GitHub integration.
- Browser-only local storage is not multi-device sync or secure private persistence.
- GitHub authorization requires a user-controlled connection and permission grant.
- Branch creation and draft PR creation can be automated after authorization; merging and production deployment remain separate approvals.
- Some integrations still require external providers, accounts, internet access, and possible fees.
- The system must always disclose when a step is manual, unavailable, unverified, or waiting for user action.

**Guiding rule:** Simplify the process, not the safeguards. Make the safe path the easy path.
