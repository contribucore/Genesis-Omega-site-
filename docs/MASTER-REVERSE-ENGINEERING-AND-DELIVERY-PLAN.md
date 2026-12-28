# Genesis Omega Master Reverse-Engineering, Product, and Delivery Plan

**Status:** BLUE — engineering operating plan. This document is not evidence that the listed capabilities are implemented or validated.

## Mission and product promise

Genesis Omega is intended to help people move from a plain-language goal to a safe, understandable, verifiable result. It should coordinate human judgment, AI systems, tools, files, devices, and evidence without hiding cost, risk, uncertainty, or ownership.

The quality target is not merely a visually impressive website. The product must be easier to understand, more accessible, more transparent, and more useful than a collection of disconnected tools.

## Non-negotiable operating rules

1. Preserve originals, prior versions, source evidence, and decisions. Make additive, reviewable changes.
2. Separate public website, private authenticated application, and trusted backend services.
3. Never expose API keys, OAuth secrets, private data, or privileged operations in public browser code.
4. Use the smallest toolset that can accomplish the current goal. Prefer existing native capabilities and no-cost/local options where practical.
5. Verify live capability, price, terms, device compatibility, privacy, export, and availability before recommending or connecting a tool.
6. Ask for explicit approval before account connections, paid actions, publishing, sending messages, deleting data, or controlling hardware.
7. Distinguish concept, design, built, tested, validated, and released.
8. Preserve failed tests and uncertainty. Do not convert assumptions into facts.
9. Use lawful public documentation and authorized testing only. Do not bypass access controls or interfere with systems.
10. Every feature must have a user-facing explanation, a safe failure state, and a way to recover or leave.

## Research and reverse-engineering method

Apply this cycle to each meaningful feature or external system:

### 1. MAP
Identify users, goals, interfaces, inputs, outputs, components, dependencies, data flows, business incentives, costs, permissions, and operating environment.

### 2. EVIDENCE
Collect official documentation, terms, public interfaces, standards, independent research, and reproducible observations. Record source, date, version, confidence, and gaps.

### 3. PATTERNS
Compare multiple implementations. Identify common mechanisms, strong design patterns, accessibility practices, bottlenecks, vendor lock-in, and failure modes.

### 4. WEAKNESSES
Examine usability friction, security boundaries, privacy exposure, confusing status, hidden costs, fragile dependencies, recovery gaps, and unsupported claims.

### 5. RECONSTRUCTION
Create an independent requirements map, user journey, component diagram, data model, threat model, and test plan. Reproduce behavior only through authorized means.

### 6. OPPORTUNITY
Identify what can be simplified, made more accessible, made more transparent, made interoperable, or delivered at lower cost.

### 7. VALIDATION
Build the smallest safe proof. Test against acceptance criteria on target devices. Record environment, steps, expected result, observed result, failures, and evidence.

### 8. ARCHIVE
Preserve source files, revisions, decisions, test records, costs, and recovery instructions. Link each result to the project and its dependencies.

## Product architecture

### Public website
Purpose: explain the mission, show real projects and readiness, help visitors find services and participation paths, and provide trustworthy evidence.

Required areas:
- Home and mission
- Explore projects and programs
- Create Studio and demonstrations
- Research and evidence
- Opportunity and services
- About, governance, privacy, accessibility, and contact

Public site rules:
- No private project records or account data.
- No false connection indicators or placeholder actions.
- No public API credentials.
- Clear concept-art labels and product readiness.
- Responsive, keyboard accessible, screen-reader meaningful, reduced-motion aware.
- Every route, asset, form, and external link tested.

### Private Genesis application
Purpose: owner-controlled workspace, not a public static page.

Core areas:
- Talk to Genesis: speech capture, transcript review, read-back, and accessible text alternative.
- My Work: projects, tasks, milestones, approvals, dependencies.
- AI Bridge: provider adapters, model choice, cost/usage, health, disconnect.
- Create Studio: image, 3D, CAD, video, audio, diagrams, code, hardware.
- Research & Tools: tool discovery, evidence, comparisons, test records.
- Knowledge Vault: searchable, versioned, exportable user-owned records.
- Permissions & Activity: scoped consent, approvals, audit, recovery.

### Trusted backend
- Authentication and authorization.
- Server-side secret management and provider adapters.
- Explicit permission scopes and revocation.
- Audit events and usage/cost controls.
- Versioned data APIs and schema validation.
- Encrypted storage, backup, restore, export, and retention controls.
- Sandboxed jobs and safe file handling.
- Monitoring, error reporting, rate limits, and incident recovery.

### Hybrid local/cloud layer
- Local-first storage where feasible.
- Cloud services only where they add justified capability.
- Offline behavior clearly specified and tested.
- Portable export and provider-independent formats.
- No assumption that peer-to-peer or distributed storage automatically provides privacy, authorization, or durability.

## Genesis tool discovery system

A tool is not simply a product name. Each registry record must include:
- Stable tool ID and name.
- Category and exact capability.
- Inputs, outputs, file formats, and API or app integration type.
- Current availability and region/account restrictions.
- Pricing model, free limits, usage charges, and date checked.
- Device, operating system, hardware, and connectivity requirements.
- Data handling, retention, privacy, and training settings when known.
- Permissions and possible external side effects.
- Reliability evidence, test date, known limitations, and failure modes.
- Export/portability and lock-in risk.
- Alternatives and local/offline candidates.
- Relevant project, milestone, and acceptance criteria.

### Tool selection algorithm
1. Translate the user's request into an outcome and acceptance criteria.
2. Check whether Genesis can do the work with currently available built-in tools.
3. Search the maintained registry for the minimum capable toolchain.
4. Verify current documentation, availability, cost, compatibility, data handling, and permissions.
5. Compare the best-fit option with one practical fallback.
6. Explain the choice in plain language and show a preview where possible.
7. Ask for permission before connecting, purchasing, publishing, or changing external data.
8. Run a low-risk proof with synthetic or non-sensitive information.
9. Record the version, cost, permissions, result, and next review date.
10. Re-check tools when the project stage or requirements change.

The registry must show "unknown" where facts are not verified. A listing does not mean a tool is connected or approved.

## Improvement engine

Every improvement proposal should state:
- Current user problem.
- Baseline behavior and evidence.
- Proposed change.
- Expected measurable benefit.
- Cost, risk, and dependencies.
- Test method and pass/fail criteria.
- Rollback plan.
- Observed result after implementation.

Prioritize improvements by user impact, safety, confidence, effort, and cost. Do not optimize a metric in a way that harms accessibility, privacy, reliability, or user control.

## Quality and release gates

### Gate A — source and build
- Valid HTML/CSS/JS; no syntax errors.
- Build and deployment workflow succeeds.
- No secrets, private data, or accidental licenses.
- Dependencies and assets resolve.

### Gate B — behavior
- Every control has a real, documented action.
- Forms have truthful submission and error states.
- Import/export and persistence tested.
- Error handling, empty states, and recovery tested.

### Gate C — accessibility and usability
- Keyboard-only navigation and visible focus.
- Semantic headings, labels, landmarks, and accessible names.
- Screen-reader review.
- Contrast, zoom, captions, reduced motion.
- Touch targets and readable content.
- Test widths 320, 375, 430, tablet, and desktop.

### Gate D — device and browser
- iPhone Safari.
- Chromebook Chrome.
- Desktop browser where required.
- Portrait/landscape and connectivity-loss tests.
- Real user walkthroughs with no developer assumptions.

### Gate E — privacy and security
- Threat model and data inventory.
- Authentication, authorization, least privilege.
- Secret scanning and history review.
- Secure transport and storage.
- Consent, retention, export, deletion, backup, restore.
- Dependency and input validation review.
- Independent review for sensitive or high-impact features.

### Gate F — release and operations
- Live route and link checks.
- Contact and privacy paths verified.
- Monitoring and incident response documented.
- Rollback and recovery tested.
- Release notes and known limitations published.

## Evidence labels

- GREEN — tested: repeatable test passed with recorded evidence.
- BLUE — built/documented: code or design exists; validation remains.
- YELLOW — research/testing: evidence, feasibility, or compatibility incomplete.
- RED — blocked/unsafe/disproven: do not proceed until resolved.

## Initial implementation order

### P0 — public experience
- Complete route, link, asset, responsive, accessibility, and content review.
- Make navigation simpler and consistent.
- Add Create Studio as a clearly labeled planning tool, not a false live AI promise.
- Improve About/Trust, privacy, ownership, and contact clarity.

### P1 — Command Center foundation
- Complete schema validation and safe import/export.
- Add edit/archive/delete with confirmation and recovery.
- Add automated tests and browser/device test evidence.
- Define migration and backup format.

### P2 — private application foundation
- Select secure hosting/backend architecture.
- Implement authentication, authorization, secrets, audit, and recovery.
- Keep public site and private app separate.
- Build a minimal private project/task service before adding model autonomy.

### P3 — AI Bridge
- Provider-independent adapter interface.
- Start with one provider and one safe task.
- Add provider comparison, cost controls, usage visibility, and disconnect.
- Add another provider only after adapter and data-boundary tests pass.
- Evaluate local models against actual device capability and use case.

### P4 — tool registry and Create Studio
- Build a versioned registry and search interface.
- Add verified cost/availability/device/privacy metadata.
- Connect tool recommendations to real project milestones.
- Add approval and safe test workflow.
- Keep manual alternatives when no supported integration exists.

### P5 — Knowledge Vault and memory
- User-owned, exportable, versioned knowledge.
- Provenance and source references.
- Encrypted backup and tested restore.
- Conflict resolution and retention controls.

### P6 — local hardware and network
- Verify exact ESP32 board and sensor identities.
- One function at a time; safe wiring and power checks.
- Local Home Hub proof with synthetic data.
- Compare network and storage protocols against measured use cases.
- Only expand after reliability, security, consent, and regulatory checks.

## Completion record template

For every feature, preserve:
- Feature ID and owner.
- Requirement and user story.
- Original source and revision history.
- Architecture and dependencies.
- Evidence and confidence.
- Acceptance criteria.
- Test environment and steps.
- Expected and observed results.
- Defects and follow-up work.
- Security/privacy review.
- Release state and rollback.
- Date of next review.

## Current boundary

The public website is a static GitHub Pages site. The Create Studio page is a local planning aid. The voice page is a browser prototype. There is no production private backend, secure login, live multi-provider AI gateway, dynamic tool registry, or autonomous tool execution in this release. Those capabilities require separate implementation and validation.
