# Genesis Omega Tool Directory and AI Bridge Guide

**Status:** BLUE — current tools and workflows documented; provider integrations are not connected to the public site.
**Purpose:** Keep usable tools visible while the system grows. Never hide an existing useful tool merely because a later integration is planned.

## Tools usable now

| Tool | How to open | What it does | Honest status |
|---|---|---|---|
| ChatGPT | https://chatgpt.com/ | Current conversational assistant; research, planning, writing, coding, image generation, and account-enabled tools | Available in this ChatGPT session; capabilities depend on account and enabled connections |
| Gemini | https://gemini.google.com/ | Independent second-model review and separate provider perspective | External web app; user must sign in |
| Claude | https://claude.ai/ | Independent review, writing, document and code assistance | External web app; user must sign in |
| OpenAI API platform | https://platform.openai.com/ | Future programmatic model integration | Developer platform; API usage/billing separate from ChatGPT |
| Google AI Studio | https://aistudio.google.com/ | Future Gemini API experimentation | Developer platform; check current quotas and billing |
| Claude Platform | https://platform.claude.com/ | Future Claude API integration | Developer platform; API usage/billing separate from Claude chat |
| Genesis Launchpad | ../launchpad.html | Navigate public programs, paths, and service areas | Built browser page |
| Genesis Create Studio | ../studio.html | Goal-to-build plan and completion checks | Browser planning tool; not live AI |
| Genesis Command Center | ../command-center-prototype/ | Browser-local projects, tasks, ideas, backup export/import | Prototype; no account, backend, sync, or private vault |
| Network & Data Lab | ../network.html | Research architecture for local-first and resilient data transfer | Research page; no production mesh deployed |
| Research Lab | ../research.html | Public research areas and engineering direction | Documentation/research surface |

## AI bridge workflow (available immediately)

1. Start the task in ChatGPT. State objective, constraints, target device, budget, and acceptance criteria.
2. Ask ChatGPT to produce a structured draft with evidence, uncertainties, risks, and tests.
3. Open Gemini or Claude. Use the AI Bridge page's handoff prompt builder to package the task and first output.
4. Ask the second model to independently challenge the answer. It must identify unsupported claims, contradictions, risks, cheaper alternatives, and tests.
5. Return the critique to ChatGPT. Ask for a side-by-side comparison and a proposed decision.
6. You approve the decision. Record original outputs, final decision, sources, date, and observed tests.
7. For high-impact work, perform a real-world test or obtain a third review. Agreement between models is not proof.

## Safety rules

- Never paste passwords, API keys, recovery codes, private family information, or sensitive health/financial records into a public page or an unapproved external model.
- Do not put provider API keys in HTML, JavaScript, GitHub Pages, or browser local storage.
- API integration requires a trusted backend, secret manager, authentication, authorization, rate limits, usage limits, logging, and revocation.
- API billing is separate from consumer chat subscriptions unless the provider explicitly states otherwise.
- Model outputs are proposals, not evidence. Verify factual claims against primary sources and tests.
- Do not send a message, publish, spend money, change an account, or control hardware without explicit human approval.

## Future automatic bridge architecture

1. Provider adapter interface: normalized request, response, streaming, error, and usage metadata.
2. Server-side credentials: encrypted secret storage; never expose keys to the browser.
3. Router: user-selected model, task routing, fallback policy, and budget ceiling.
4. Review coordinator: independent critique, disagreement map, source verification, and human decision.
5. Tool registry: exact capability, permissions, data classes, cost, status, and tested versions.
6. Audit ledger: append-only task ID, provider/model, time, consent, redacted inputs, output references, cost, and test result.
7. User controls: connect/disconnect, revoke, export, delete, retention, and approval.
8. Local-first option: later evaluate local inference on suitable hardware; benchmark memory, speed, power, privacy, and device fit before choosing.

## Capability labels

- GREEN: tested and repeatable with recorded evidence.
- BLUE: built or documented; validation or integration remains.
- YELLOW: research, compatibility, or testing incomplete.
- RED: blocked, unsafe, or disproven.

A provider appearing in this directory does not mean it is connected to Genesis Omega. External account access remains under the user's control.
