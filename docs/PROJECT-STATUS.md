# Project Status and Work Queue

**Last updated:** 2026-12-27  
**Overall status:** Foundation being organized. No integrated Genesis Omega product or network is claimed to be complete.

## Confirmed repository state

- Repository: `contribucore/Genesis-Omega-site-`
- Default branch: `main`
- Visibility: public
- Initial `README.md` committed and read back successfully.
- Remaining structure is being added as separate, reviewable files.
- Do not confuse this repository with the similarly named `contribucore/Gene-Omega-site`.

## Priority work queue

### P0 — Foundation and public readiness
- [x] Add initial project README.
- [ ] Add static landing page and confirm links render correctly.
- [ ] Add contributor and quick-start guides.
- [ ] Add architecture, governance, security, and roadmap documents.
- [ ] Review all public files for private data, secrets, unsupported claims, and IP/licensing issues.
- [ ] Decide whether and how the public site should be hosted; do not enable deployment without owner approval.

### P1 — Hardware proof of concept
- [ ] Confirm exact model and markings of the programmed classic ESP32.
- [ ] Confirm exact model and markings of the ESP32D board.
- [ ] Inventory available cables, adapters, and jumper wires.
- [ ] Verify the MPU-6050 breakout identity, voltage, and pinout.
- [ ] Create a safe wiring plan and one-function-at-a-time test plan.
- [ ] Record firmware source, version, and reproducible test results.

### P2 — Home Hub requirements
- [ ] Define HWP-001A user requirements and minimum viable functions.
- [ ] Set a low-cost bill of materials and power budget.
- [ ] Define local storage, backup, restore, update, and access-control requirements.
- [ ] Threat-model the hub before connecting it to sensitive home devices or data.

### P3 — Network research
- [ ] Compare Reticulum, LoRa, Meshtastic, and Wi-Fi HaLow against use cases.
- [ ] Record regulatory, range, throughput, latency, power, cost, and security constraints.
- [ ] Select a small controlled experiment only after comparison.

### P4 — Intelligence and services
- [ ] Specify MAP, MEMORY, TRUTH, EXECUTE, GUARD, and OPPORTUNITY interfaces.
- [ ] Define model/provider adapters and human approval boundaries.
- [ ] Define knowledge provenance, versioning, and retention.
- [ ] Prototype one narrow workflow and evaluate it before expansion.

## Known constraints and safeguards

- Keep the system affordable and local-first where practical.
- Avoid vendor lock-in and dependence on a single AI model.
- Do not put secrets, private family records, or personal health/financial data in this public repository.
- Do not assume the two ESP32 boards share pinouts or capabilities.
- Treat network technologies as candidates until tested.
- No open-source license has been selected; do not add a license file without an explicit decision.
- Contributors do not automatically receive ownership of ContribuCore IP.

## Status update rule

Move an item to tested or verified only after recording the test method, environment, observed result, and evidence. If blocked, name the missing dependency. Keep old decisions and research traceable rather than silently replacing them.
