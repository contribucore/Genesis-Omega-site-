# GON-001 — Genesis Open Network
**Program:** Genesis Omega / Omega Network  
**Status:** YELLOW — research architecture; no network deployment or airborne capability is claimed.  
**Created:** 2026-12-27  
**Classification:** Internal design concept published in the project repository; do not treat as a technical specification or authorization to transmit.

## 1. Purpose
Develop a cooperative, resilient communications architecture that can carry messages and services across multiple authorized network types. The network should continue useful local communication during internet outages, use available authorized connectivity when permitted, and avoid dependence on a single carrier, cloud, AI model, or physical route.

## 2. Core principle
**One cooperative network; multiple lawful paths.** Genesis nodes may select among links for which the operator has permission and the equipment is certified and configured to operate. No node may bypass Wi-Fi credentials, captive portals, access controls, ISP restrictions, spectrum rules, aviation requirements, or another operator's security boundary.

## 3. Layered architecture (proposed)
1. **Personal / device layer:** phones, computers, sensors, ESP32-class devices, and future wearables.
2. **Home / community layer:** Home Hub gateways, private LANs, guest networks, authorized community Wi-Fi, and consenting mesh relays.
3. **Regional terrestrial layer:** broadband, cellular, fixed wireless, licensed point-to-point links, and authorized public/institutional access.
4. **Airborne layer (future research):** authorized aircraft/UAS relay experiments where legally permitted; later, high-altitude platform stations (HAPS) operating under applicable aviation, spectrum, and telecommunications authorizations.
5. **Space layer (partner/service integration):** commercial satellite connectivity and, where available, interoperable non-terrestrial network services. Genesis initially consumes authorized services rather than attempting to build or launch satellites.

## 4. Network functions
- **Path selection:** choose an available authorized link based on reachability, cost, latency, bandwidth, reliability, power, and policy.
- **Store-and-forward:** queue and forward messages when links become available; clearly distinguish delayed delivery from live connectivity.
- **Local-first services:** local AI, local storage, device coordination, and local messaging should continue without internet where feasible.
- **Gateway isolation:** private device addresses, firewall policy, segmented guest/owner networks, least privilege, and authenticated gateway access.
- **Identity and trust:** mutually authenticated nodes, key rotation, revocation, signed software/configuration, audit logs, and explicit consent for relaying.
- **Interoperability:** prefer documented standards and proven protocols; avoid proprietary lock-in and custom cryptography as a replacement for reviewed standards.
- **Human control:** consequential routing, sharing, bandwidth, and data-retention policies must be understandable and user-controlled.

## 5. Candidate technologies — evaluate, do not assume
| Candidate | Potential role | Key limits / validation |
|---|---|---|
| Ethernet / Wi-Fi | Home and local community access | Range, congestion, security, power, permitted use |
| Cellular / 4G / 5G | Wide-area terrestrial backhaul | Coverage, plan cost, carrier terms, device certification |
| LoRa / LoRaWAN | Low-rate telemetry and small messages | Not broadband; regional frequency/duty-cycle rules |
| Meshtastic | Low-power text/telemetry mesh experiments | Not a general internet replacement; topology and throughput limits |
| Reticulum | Resilient multi-medium networking research | Validate supported transports, maturity, security model, and integration cost |
| Wi-Fi HaLow | Longer-range, low-power IP networking candidate | Hardware availability, regional rules, throughput/range testing |
| Directional microwave / fixed wireless | Point-to-point backhaul | Line of sight, licensed/unlicensed band rules, installation and weather |
| Satellite NTN | Remote and backup connectivity | Service cost, coverage, terminal requirements, latency and provider dependence |
| HAPS / airborne relays | Future regional coverage and emergency backhaul | Aviation permissions, spectrum authorization, flight safety, power, payload, backhaul, economics |

## 6. Phased implementation
**Phase 0 — research and requirements**
- Define use cases: household continuity, community messaging, low-cost internet access, emergency communication, and AI service access.
- Establish threat model, data classes, consent model, spectrum/aviation constraints, power budget, and service-level targets.
- Compare protocols and total cost of ownership using primary documentation and independent testing.

**Phase 1 — one-home lab**
- Use the existing Home Hub / Chromebook environment and known hardware inventory.
- Keep the programmed classic ESP32 distinct from the second ESP32D until exact board markings and pinouts are verified.
- Establish a private LAN, firewall, local service, authenticated node identity, and offline message queue.
- Test two or more authorized nodes; record packet delivery, latency, range, throughput, power, recovery, and failure behavior.

**Phase 2 — small consenting community pilot**
- Add only participants who explicitly opt in.
- Use separate guest and owner networks, transparent bandwidth limits, logging minimization, abuse handling, and written operating terms.
- Use an authorized internet gateway; mesh participation alone does not grant internet access.

**Phase 3 — multi-link routing**
- Add a second authorized upstream path and test failover, path policy, costs, and graceful degradation.
- Compare terrestrial Wi-Fi/cellular/fixed wireless with satellite service where affordable and justified.

**Phase 4 — airborne feasibility study**
- Begin with simulation and partner research, not an unapproved flight.
- Evaluate tethered/untethered UAS and HAPS separately; assess spectrum, aviation, safety, endurance, payload, backhaul, weather, privacy, insurance, and operating economics.
- Any real transmission or flight requires appropriate equipment, operator permissions, and regulatory approvals.

**Phase 5 — federation**
- Explore interoperable regional networks and commercial/institutional partnerships while preserving user consent, data sovereignty, transparent governance, and the ability to change providers.

## 7. Security and governance requirements
- No unauthorized network access, credential guessing, captive-portal bypass, traffic interception, spoofing, or evasion of operator controls.
- Encrypt data in transit and at rest using established, reviewed standards.
- Segment networks; default-deny inbound access; expose no Home Hub administration interface directly to the public internet.
- Authenticate every participating node and gateway; revoke compromised nodes.
- Keep user data ownership, retention, relay consent, bandwidth use, and dispute handling explicit.
- Avoid collecting payload contents for routine network monitoring; log only what is necessary for security and operations.
- Document regulatory review before using radio equipment or airborne platforms.

## 8. Validation gates
A phase is not complete until its tests, environment, observed results, limitations, and evidence are archived. Minimum tests include:
- authorized onboarding and revocation;
- local communication with internet disconnected;
- secure gateway access and guest isolation;
- failover between authorized links;
- queueing and delivery behavior during outages;
- recovery after power loss and node restart;
- throughput, latency, packet loss, range, and power measurement;
- security review, backup/restore, and abuse-response exercise.

## 9. Initial decision
Proceed with **Phase 0 and Phase 1 planning**. Do not purchase airborne hardware, launch a public relay service, or claim global coverage. First prove a low-cost, local-first network between authorized devices and document measured results.

## 10. Research references
- ITU, *High-altitude platform systems (HAPS)*: https://www.itu.int/en/mediacentre/backgrounders/Pages/High-altitude-platform-systems.aspx
- HAPS Alliance, *HAPS and LEO satellite connectivity / reference architecture*: https://hapsalliance.org/
- Nature, *5G NR non-terrestrial networks: from early results to the road ahead*: https://www.nature.com/articles/s44459-026-00029-y
- FCC, *FCC 22-101*: https://docs.fcc.gov/public/attachments/FCC-22-101A1_Rcd.pdf

**Evidence label:** YELLOW. The layered concept is supported by published standards and research, but Genesis-specific design, hardware integration, legal review, economics, and field performance remain unvalidated.
