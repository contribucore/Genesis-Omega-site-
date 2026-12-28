# Genesis Omega Tool Discovery, Capability Registry, and Timing Engine

**Status:** BLUE — operating design; no live tool scanner or autonomous integration selector is implemented yet.

## Purpose

Genesis Omega should help identify the right tool for the current job, explain why it is useful, compare alternatives, and make the tool available only after the owner authorizes the connection. The system must not indiscriminately connect every service or install tools just because they exist.

## User experience

The owner can say:

- "Find the best tool to turn this design into a realistic 3D model."
- "What can help us build the Home Hub?"
- "Show me the simplest tool for making a professional video."
- "Can Genesis do this itself, or do we need another tool?"

Genesis should respond in plain language with:
1. What it understood the goal to be.
2. The recommended tool or small set of tools.
3. What each tool does and does not do.
4. Why it fits this stage of the project.
5. Cost, free-tier limits, device requirements, privacy implications, and account requirements when known.
6. Alternatives, including local/offline options when practical.
7. A demonstration or preview when possible.
8. The exact permission or user action needed to connect it.
9. A clear next step and an easy way to decline.

## Capability registry

Each tool record should include:

| Field | Meaning |
|---|---|
| Tool ID and name | Stable identity and human-readable name |
| Category | AI, 3D/CAD, image, video, audio, code, research, hardware, storage, communication, business, accessibility |
| Capability | The exact job it can perform |
| Input/output | Files, text, images, code, audio, CAD, device data, or API operations |
| Integration type | Built-in, connected app, API, local app, browser workflow, manual |
| Availability | Available, connect required, paid, trial, region-limited, unsupported, retired |
| Cost model | Free, usage-based, subscription, one-time, unknown |
| Device needs | iPhone, Chromebook/Linux, desktop GPU, microcontroller, cloud |
| Data handling | Local/cloud, retention, training settings if known, sensitive-data limits |
| Permissions | Read, write, publish, purchase, delete, device control |
| Reliability | Tested environment, date, known limitations, failure mode |
| Alternatives | Compatible tools and export formats |
| Project fit | Which Genesis program and milestone it supports |

Never infer that a tool is free, connected, secure, or available. Show unknown values as unknown and verify current terms before a purchase or integration decision.

## Tool-selection process

Use this decision sequence for each request:

1. **Understand the task:** outcome, format, realism/quality target, deadline, budget, and device.
2. **Check Genesis-native capabilities:** use existing connected tools first when they genuinely fit.
3. **Search the registry:** look for the smallest capable toolset.
4. **Verify current status:** official documentation, supported integration, pricing, export, and device compatibility.
5. **Compare:** capability, quality, learning effort, accessibility, portability, privacy, cost, and lock-in.
6. **Recommend:** one best-fit option plus a fallback; avoid overwhelming the owner.
7. **Preview:** show a sample or workflow before commitment whenever possible.
8. **Request permission:** account connection, file access, paid plan, publishing, and external changes require explicit approval.
9. **Test:** run a low-risk proof with synthetic or non-sensitive data.
10. **Record:** save the decision, version, cost, permission, test evidence, and revisit date.

## When tools should be suggested

- **3D and product visualization:** when a concept needs a dimensional model, fit check, exploded view, printable part, or photorealistic render.
- **CAD/electronics:** when a physical design needs dimensions, enclosure design, PCB, wiring diagram, BOM, or simulation.
- **Image generation/editing:** when a new visual asset or edit is explicitly required.
- **Video and motion:** when the deliverable needs animation, product demo, training, or social video.
- **Audio/voice:** when spoken interaction, narration, transcription, or accessibility is needed.
- **Research/browser tools:** when claims, suppliers, prices, regulations, or current product capabilities must be verified.
- **Code/build tools:** when the task needs a working web app, firmware, tests, deployment, or integration.
- **Local AI and compute:** when offline operation, sensitive data, predictable cost, or low-latency local control is important.
- **Hardware tools:** when a physical prototype requires sensor selection, pinout verification, power analysis, simulation, or manufacturing files.

## Safety and ownership rules

- API keys and OAuth secrets stay in a secure server-side secret store, never in public JavaScript, source control, or screenshots.
- Use least-privilege scopes; separate read-only from write/publish/delete permissions.
- No account connection, paid subscription, purchase, public post, email/message send, deletion, or hardware actuation without explicit approval.
- Do not upload private family, medical, financial, or customer information to third-party tools unless the owner explicitly approves and the data handling is understood.
- Preserve original source files and revisions. Use exportable formats and keep a record of tool/version used.
- Do not claim a tool is connected merely because it appears in the registry.
- For critical results, compare independent sources or run reproducible tests.

## First tool families to evaluate

This is a research shortlist, not a declaration that these services are connected or selected:
- 3D/product design: browser-based 3D modeling, parametric CAD, and local CAD tools.
- Visual generation: image generation and editing with rights, consistency, and export controls reviewed.
- Motion/video: storyboarding, animation, rendering, and video editing.
- Electronics: circuit simulation, PCB design, firmware development, and serial monitoring.
- AI models: OpenAI, Anthropic Claude, Google Gemini, and compatible local models through provider adapters.
- Knowledge and files: local indexing, portable export, encrypted backup, and provenance.
- Accessibility: speech-to-text, text-to-speech, captions, keyboard navigation, screen-reader support, and simplified display modes.

Specific products should be evaluated at the moment a real project task needs them. Avoid buying subscriptions before a low-cost proof shows the tool is necessary.

## Acceptance criteria

The tool-discovery feature is not complete until Genesis can search a maintained registry, verify current availability and cost, compare alternatives, explain the recommendation in plain language, request permissions, run a safe test, and preserve a user-readable decision record.
