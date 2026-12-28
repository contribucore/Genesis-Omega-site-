# Genesis Omega Roadmap

**Planning status:** Proposed sequence. Dates and completion claims are intentionally omitted until scope, resources, and evidence are known.

## Stage 0 — Foundation and governance

**Goal:** Make the project understandable, safe to contribute to, and easy to maintain.

Deliverables:
- Project overview, documentation index, contributor guide, and public landing page.
- Architecture boundaries, security baseline, change-control process, and work queue.
- Confirmed public/private repository boundary and IP/licensing review.

Acceptance:
- Links work; no secrets or private data are present.
- Proposed features are clearly labeled as proposals.
- Owner reviews the initial structure.

## Stage 1 — Physical node proof of concept

**Goal:** Demonstrate one safe, repeatable sensor or communication function.

Candidate equipment already identified:
- One classic ESP32 board that has been programmed.
- A second board labeled ESP32D, not yet assumed equivalent.
- MPU-6050 sensor.

Deliverables:
- Confirm exact board/module markings and pinouts.
- Record firmware version, wiring diagram, power requirements, and test procedure.
- Test one function at a time and document actual results.

Acceptance:
- Reproducible bench test, safe power behavior, clear recovery steps, and no exposed credentials.

## Stage 2 — Home Hub (HWP-001A) prototype

**Goal:** Establish a local-first hub for coordination, storage, and approved device communication.

Deliverables:
- Requirements, component selection, cost and power budget.
- Local service architecture and authenticated device onboarding.
- Backup, restore, update, and failure-recovery procedure.

Acceptance:
- Demonstrated local operation; measured performance and power; tested backup and recovery; documented security limitations.

## Stage 3 — Resilient network experiments

**Goal:** Evaluate whether selected links can connect authorized nodes under realistic constraints.

Candidates for comparison include Reticulum, LoRa, Meshtastic, and Wi-Fi HaLow. No option is selected by this roadmap.

Acceptance:
- Measured range, throughput, latency, energy use, reliability, legal constraints, and threat model in the intended environment.
- Interoperability and failure behavior documented.

## Stage 4 — Cooperative intelligence and knowledge services

**Goal:** Connect approved knowledge, model/tool adapters, and human-reviewed workflows.

Deliverables:
- Provenance-aware knowledge index and versioning.
- Model-independent interface and permission boundaries.
- MAP, MEMORY, TRUTH, EXECUTE, GUARD, and OPPORTUNITY specifications.
- Evaluation tests for accuracy, privacy, accessibility, and resilience.

Acceptance:
- Reproducible evaluation, traceable sources, safe execution controls, and clear human override.

## Stage 5 — Products and community pilots

**Goal:** Test practical value with consenting users and clear support boundaries.

Potential areas include accessible interfaces, family/community tools, portable personal storage, and cooperative opportunity services. Each requires a separate business, privacy, safety, and feasibility review.

Acceptance:
- User-tested need, transparent cost model, support plan, data policy, risk review, and explicit go/no-go decision.

## Roadmap discipline

A stage is not complete because a concept, diagram, or code sample exists. Completion requires the stated acceptance evidence. Keep blocked work visible and avoid promising dates or outcomes before dependencies are understood.
