# Genesis Omega Founder Workspace

**Current status:** Expanded static founder-workspace preview on the `genesis-platform-shell` branch. It includes a responsive command interface, local build board, 100-checkpoint engineering review, AI task-packet template, quantum research area, and local notes with JSON export/import.

## Preview contents

- Home command overview
- Build Board with local task tracking
- 100-Point Engineering Review across ten areas
- AI Council / provider-neutral task packet
- Quantum Lab with official IBM Quantum, Amazon Braket and Azure Quantum research links
- Knowledge workspace with local notes and JSON backup/import
- Security and launch-control status

## Important boundaries

This is a static browser application. It has no login, server, private database, encrypted vault, AI provider API connections, live feeds, iPhone control, quantum hardware connection, or team synchronization. Browser local storage is not a secure vault. Do not enter credentials, API keys, personal records, customer data, financial account information, or confidential invention details.

The 100-point review tracks whether a checkpoint has been reviewed. A checked box does not mean that the requirement passed, was implemented, or was independently validated.

## Preview deployment

A GitHub Pages workflow has been added for the `genesis-platform-shell` branch. It attempts to configure and deploy the contents of this folder when a qualifying push runs. The live URL is **not confirmed** until GitHub Actions reports a successful deployment and the published page is opened and tested.

If the workflow does not run automatically, open the repository's Actions tab and check whether the workflow is enabled and whether Pages deployment is permitted. Do not publish confidential data to this public repository.

## Production release gates

1. Create a separate private source repository for confidential company development. Keep this public repository free of secrets and internal records.
2. Select hosting, database, authentication and identity providers based on security, exportability, recovery, data location, cost and operational complexity.
3. Implement owner authentication with MFA/passkeys and server-side resource authorization.
4. Add managed secrets, encrypted storage, append-only audit events, consent, revocation and cost limits.
5. Add versioned knowledge storage, source provenance, import review, independent backups and tested restoration.
6. Connect one AI provider through a server-side adapter; test authorization, cost ceilings, failure handling and revocation before adding others.
7. Complete accessibility and security verification, including WCAG 2.2 AA evaluation and OWASP ASVS-based testing.
8. Conduct staging tests, rollback rehearsal and founder approval before production use.

## Quantum strategy

Use classical baselines and simulators first. Evaluate IBM Quantum, Amazon Braket or Azure Quantum only for a defined workload where a hybrid or quantum method may provide measurable value. No quantum advantage is assumed. Separately plan migration to standardized post-quantum cryptography using maintained implementations and supported protocols.

## Project records

See `MASTER-ENGINEERING-BACKLOG.md`, `TECHNOLOGY-OPTIONS-AND-RESEARCH.md`, `ECOSYSTEM-ARCHITECTURE.md`, `AI-BRIDGE-IMPLEMENTATION-ROADMAP.md`, and `SECURITY-GOVERNANCE-BASELINE.md` for the broader engineering design.
