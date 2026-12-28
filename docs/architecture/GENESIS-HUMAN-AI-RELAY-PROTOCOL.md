# Genesis Human–AI Relay Protocol

**Status:** Designed for immediate human-mediated use; no direct provider integrations are implied.
**Owner:** ContribuCore LLC
**System:** Genesis / MEGA GENESIS
**Purpose:** Let independent AI systems contribute to one governed project even when they cannot communicate directly.

## 1. Operating model

The user acts as the authorized relay between separate AI sessions. Genesis prepares a portable task packet; the user pastes it into another AI; that AI returns a response; Genesis evaluates the response against the same task and evidence standard. This is human-mediated collaboration, not direct model-to-model communication.

## 2. Standard task packet

Every handoff should include:
- Project ID and task ID
- Task title and exact question
- Assigned role (researcher, architect, critic, tester, editor, accessibility reviewer, etc.)
- Relevant context only; exclude secrets and unnecessary personal data
- Constraints, budget, device assumptions, and prohibited actions
- Required output structure
- Evidence requirements and source-date expectations
- Known uncertainties and what must not be assumed

## 3. Required response format

Ask each AI to return:
1. Short conclusion
2. Proposed solution or findings
3. Evidence and source links with dates
4. Assumptions and confidence
5. Risks, limitations, and failure modes
6. Disagreements with the task packet or other known findings
7. A practical next test
8. Any code or artifacts as separate, clearly labeled sections

The responding AI should identify its provider/model if known and the date of the response. If it cannot verify a claim, it must say so.

## 4. Genesis evaluation

For each returned response, Genesis records:
- What is directly supported by evidence
- What is plausible but unverified
- What conflicts with existing project facts
- What introduces legal, security, privacy, cost, or accessibility risk
- What can be tested using available equipment
- Whether another independent review is required

Use evidence statuses:
- **GREEN — Demonstrated:** reproducible test completed.
- **BLUE — Independently verified:** a separate reliable source or independent test confirms it.
- **YELLOW — Promising:** plausible but not yet demonstrated.
- **RED — Blocked:** failed, unsafe, unsupported, or currently infeasible.

Do not award GREEN or BLUE based only on an AI's confident statement.

## 5. Challenge rounds

When AIs disagree, do not average their answers. Create a challenge packet containing:
- The exact disputed claims
- Evidence offered by each side
- Missing evidence
- A request for each reviewer to critique the strongest opposing argument
- A test that could resolve the disagreement

A final decision should state the evidence, uncertainty, and human approval required.

## 6. Security and privacy

- Never paste passwords, one-time codes, API keys, private tokens, bank credentials, or sensitive customer records into an AI prompt.
- Do not paste confidential personal or business data unless the destination's privacy terms and authorization have been checked.
- Use redacted examples and synthetic test data wherever possible.
- Treat all AI output and linked files as untrusted until reviewed.
- Do not let a model independently publish content, spend money, contact customers, change account settings, or execute code against production systems.
- API keys belong only in a protected server-side secrets store, never in browser JavaScript or public repository files.

## 7. Copy/paste workflow

1. Genesis drafts the task packet.
2. User copies the packet to the selected AI.
3. User returns the complete response to Genesis, including sources and model identity if available.
4. Genesis compares claims, evidence, risks, and testability.
5. If needed, Genesis prepares a challenge round for another AI.
6. The user approves any consequential decision.
7. The accepted result is saved to the project record with version/date and evidence status.

## 8. Roadmap to direct interoperability

**Phase A — Human relay:** portable task packets and structured response capture.

**Phase B — Collaboration Desk:** browser interface to prepare packets, copy prompts, paste responses, label providers, compare outputs, and export an audit record. Local browser storage is a convenience, not secure cloud storage.

**Phase C — Secure orchestration backend:** authenticated server, database, role-based access, encrypted secrets, audit log, provider-specific adapters, budgets, rate limits, and explicit human approval gates.

**Phase D — Multi-agent test harness:** repeatable benchmark tasks, independent reviewers, adversarial critique, source checking, and reproducibility reports.

No direct connector should be enabled until its permissions, data handling, costs, and failure behavior are documented and tested.

## 9. Acceptance tests

- A task packet can be copied without losing required context.
- A returned response can be associated with its project, task, provider, and date.
- Unsupported claims are visibly marked as unverified.
- Conflicting responses produce a challenge packet rather than an automatic vote.
- No secret or private data is required for the human relay.
- The accepted result can be exported and restored.
- A user can reject a recommendation and retain the evidence trail.

**Current truth:** The human relay can be used immediately in separate AI chats. The Collaboration Desk and direct provider integrations remain future implementation work until built and tested.
