# Genesis Omega — AI Bridge Implementation Roadmap

**Status:** Planned; no provider integrations are active in this prototype.

## Objective

Create a controlled coordination layer that lets the founder submit a task to supported AI systems, compare their work, preserve evidence, and approve the resulting action.

## Bridge components

### A. Provider registry
For each provider, record:
- provider and model identifier
- supported API capabilities
- authentication method and secret-storage location
- data processing and retention terms
- pricing, rate limits, and usage limits
- enabled/disabled state
- last successful health check

### B. Task router
Select providers based on task type, privacy classification, cost ceiling, availability, and capability. Do not route confidential or restricted data to a provider unless the data policy explicitly permits it.

### C. Context packager
Send only the minimum context required. Include project identifiers and source references rather than copying entire private archives by default.

### D. Response normalizer
Store provider output with provenance. Separate factual claims, cited evidence, assumptions, opinions, and proposed actions.

### E. Council review
Compare responses for:
- agreement and disagreement
- evidence quality and source freshness
- hidden assumptions
- legal, financial, privacy, security, and safety risks
- cost and feasibility
- tests needed before action

### F. Human approval gate
The founder or an explicitly authorized person approves consequential actions. A model response is not approval.

## Initial build stages

1. Define the internal provider interface and task schema.
2. Build a mock adapter for development and interface testing.
3. Add secure server-side secret management.
4. Connect one provider through its official API after the owner configures credentials.
5. Test failures, timeouts, rate limits, cost ceilings, and data minimization.
6. Add a second provider and compare outputs.
7. Add user-mediated handoff for providers without supported APIs.
8. Add audit records and exportable task histories.

## Initial task lifecycle

Draft → Policy Check → Approved to Send → Submitted → Response Received → Compared → Human Decision → Archived.

## Required safety controls

- API keys never appear in browser code, public repositories, logs, or client-visible responses.
- No automatic cross-provider sharing of sensitive context.
- Per-provider spending ceilings and a global budget limit.
- Tool permissions scoped to the task.
- Explicit confirmation before external actions.
- Revocation and credential-rotation procedures.
- Clear indication when an integration is unavailable or stale.

## Verification checklist

- [ ] Provider connection tested with non-sensitive test data.
- [ ] Secret is server-side only.
- [ ] Cost and rate limits enforced.
- [ ] Data sent is visible to the user.
- [ ] Provider response provenance retained.
- [ ] Error and timeout behavior tested.
- [ ] Revocation tested.
- [ ] Human approval required for consequential actions.

## Current truth

The existing Genesis shell only displays an AI Bridge concept. It does not connect to ChatGPT, Claude, Gemini, local models, or other providers. This roadmap is not proof of integration.
