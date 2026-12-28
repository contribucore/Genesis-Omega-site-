# GID-001 — Genesis Identity System
**Research baseline · Rev A · 2026-12-28 · Status: YELLOW (desk research/design; no implementation validation)**

## 1. Decision summary

Genesis should not equate identity with a login, a DID, a public credential, or a device serial number. Use a layered identity system with distinct records and cryptographic authority:

1. **Account identity** — the owner-controlled Genesis account and recovery policy.
2. **Authenticator identity** — passkeys/security keys used to prove control of the account.
3. **Person/organization identity claims** — optional verified attributes, issued by an authority and represented using interoperable credentials when needed.
4. **Device identity** — unique cryptographic identity for each Home Hub, ESP32-class node, phone, or module; separate from its owner.
5. **Workload/agent identity** — short-lived identity for each software agent/service, with explicit audience, task, scope, expiry, and delegation chain.
6. **Relationship/authorization records** — ownership, membership, role, capability, consent, and delegated authority. These are policy records, not proof of a human's civil identity.

No single identifier is a universal root of trust. Genesis must be able to operate with a private account identifier even when DID resolution, credential issuers, or external identity providers are unavailable.

## 2. Evidence ledger

| ID | Evidence / date | What it supports | Limits / status |
|---|---|---|---|
| ID-E01 | [NIST SP 800-63-4, final 2025-07-31](https://csrc.nist.gov/pubs/sp/800/63/4/final) | Risk-based identity proofing, authentication, federation and lifecycle requirements; current US government baseline | Guidance for government systems; adapt to Genesis risk, not a blanket certification |
| ID-E02 | [NIST SP 800-63B-4](https://csrc.nist.gov/pubs/sp/800/63/b/4/final) | Authenticator management and authentication assurance levels | Does not prescribe a single product or Genesis implementation |
| ID-E03 | [NIST SP 800-63C-4](https://csrc.nist.gov/pubs/sp/800/63/c/4/final) | Federation and assertions across independently administered parties | Federation adds trust in issuers and metadata; not required for local-only use |
| ID-E04 | [W3C DID Core 1.1, Candidate Recommendation 2026-03-05](https://www.w3.org/TR/2026/CR-did-1.1/) | DID documents, controllers, verification methods, method-specific operations, recovery considerations | CR, not a universal DID deployment recipe; methods differ and recovery is not interoperable by default |
| ID-E05 | [W3C Verifiable Credentials Data Model 2.0, Recommendation 2025-05-15](https://www.w3.org/TR/vc-data-model/) | Issuer/holder/verifier model and interoperable credential data model | A valid signature proves integrity/issuer control, not truth or entitlement of every claim |
| ID-E06 | [OpenID4VP 1.0 final, 2025-07-09](https://openid.net/specs/openid-4-verifiable-presentations-1_0-final.html) | OAuth-based presentation protocol for credential exchange | Must select credential formats/profiles and validate issuer trust independently |
| ID-E07 | [OpenID4VC HAIP 1.0 final, 2025-12-24](https://openid.net/specs/openid4vc-high-assurance-interoperability-profile-1_0.html) | Interoperability profile using OpenID4VC protocols with SD-JWT VC and ISO mdoc | High-assurance interoperability profile; not a replacement for local account authentication |
| ID-E08 | [OpenID Foundation conformance update, 2026-08-07](https://openid.net/openid4vp-and-openid4vci-conformance-tests-are-complete-and-open-for-self-certification/) | Published conformance tests and self-certification path for OpenID4VP/VCI + HAIP | Passing conformance tests is not a complete security assessment |
| ID-E09 | [FIDO Alliance passkeys and verifiable credentials white paper, 2025](https://fidoalliance.org/wp-content/uploads/2025/09/FIDO-White-Paper-passkeys-and-verifiable-digital-credentials.pdf) | Practical separation: passkeys for routine authentication, verified credentials for identity proofing/recovery in higher-assurance cases | Industry guidance; platform sync and account recovery models vary |
| ID-E10 | [NIST Post-Quantum Cryptography project](https://csrc.nist.gov/projects/post-quantum-cryptography) | FIPS 203 ML-KEM, FIPS 204 ML-DSA, FIPS 205 SLH-DSA; migration planning and 2035 deprecation horizon | Does not mean all protocols or authenticators support PQ algorithms today |
| ID-E11 | [Security analysis of blockchain-based DID services, IEEE Access 2021](https://doi.org/10.1109/ACCESS.2021.3054887) | DID ecosystem attack surface spans wallet, resolver and service components | Research examines blockchain DID services; findings must be mapped to chosen method |
| ID-E12 | [Genesis Command Universe architecture baseline](https://github.com/contribucore/Genesis-Omega-site-/blob/genesis-command-universe-foundation/docs/GENESIS-COMMAND-UNIVERSE-ARCHITECTURE.md) | Existing requirement to separate owner, agent, device and service identities; least privilege and explicit approvals | Existing design document, not evidence of a working identity service |

## 3. Competing approaches

| Approach | Strengths | Weaknesses / failure modes | Genesis position |
|---|---|---|---|
| Central account + passkeys | Mature browser/platform support; phishing-resistant public-key challenge; straightforward revocation and account recovery | Provider account recovery can become a dependency; synced passkeys inherit ecosystem/account risks; device-bound keys can be lost | **Primary first-release authentication** using a replaceable account service and multiple enrolled authenticators |
| Federated login (OIDC) | Fast integration; users can use an existing identity provider; standards-based | IdP outage/lockout, correlation, account linking mistakes, provider policy changes | Optional sign-in adapter, never sole recovery route |
| DIDs + Verifiable Credentials | Portable identifiers/claims; issuer/holder/verifier separation; can support selective disclosure depending on format/proof system | Method fragmentation, resolver availability, correlation, issuer trust, wallet compromise, recovery gaps | Optional interoperability and attestations; do not make every Genesis account depend on a public DID |
| Self-sovereign wallet-only | User custody and portability | User bears key loss, device compromise and backup complexity; recovery can be unforgiving | Offer advanced custody later, not the only user path |
| Blockchain-anchored identity | Public ordering/anchoring and some tamper evidence | Fees, permanence, metadata leakage, governance and chain dependencies; does not solve endpoint security or truthful claims | No blockchain requirement for Genesis identity |
| Workload identity (e.g. SPIFFE-style) | Short-lived service identity, attestation and automated rotation for machine workloads | Operational complexity; infrastructure trust roots still need protection | Use concepts for backend agents/services; don't pretend an AI agent is a human or legal person |

## 4. Proposed architecture and interfaces

### 4.1 Trust planes

- **Owner plane:** owner account, authenticators, recovery contacts/codes, organization membership.
- **Credential plane:** external claims and issuer trust lists; optional credential wallet.
- **Device plane:** per-device key pair, hardware/firmware attestation where available, pairing state, owner binding, capabilities.
- **Agent plane:** workload identity, agent type, software build, task assignment, provider/model declaration, policy-bound delegated token.
- **Policy plane:** authorization decisions, approvals, revocations, audit trail.

The planes are linked by explicit, versioned relationship records. Do not reuse a person's login key as a device key or agent key.

### 4.2 Authentication

- First release: WebAuthn/passkeys, with at least two owner-enrolled authenticators or a carefully tested recovery path.
- Require user verification for sensitive account and key-management operations.
- Keep a standards-based password fallback only if operationally needed; hash with a reviewed memory-hard password hashing library (Argon2id or scrypt), rate-limit, and never store plaintext.
- Use short-lived sessions, secure HttpOnly/SameSite cookies for web sessions, CSRF protection, origin binding, session rotation, and device/session revocation.
- Recovery must not be weaker than ordinary login. No secret questions, no support backdoor, no single email link that silently replaces all authenticators.
- A recovery event should notify the owner through existing channels, impose risk-appropriate delay for sensitive changes, revoke lost authenticators, rotate affected keys, and create an immutable audit event.

### 4.3 Authorization and delegation

Represent authority as a constrained grant, not as a copied master credential:

`grant = {subject, issuer, audience, resource, actions, constraints, issued_at, expires_at, parent_grant, approval_ref}`

- Default deny; least privilege; explicit resource and action scopes.
- Agent grants are task-bound and short-lived; no wildcard owner/admin scope.
- Delegation depth and total lifetime are bounded; revocation propagates to descendants.
- Separate policy decision from policy enforcement; every sensitive tool checks server-side.
- Human approval is required for spending, external communications, production deployment, account changes, legal filings, destructive actions, and hardware flashing.
- Keep owner authorization distinct from an agent's ability to request approval.

### 4.4 Device identity

- Generate a unique key per physical device at provisioning; never ship a shared fleet secret.
- Prefer a secure element/TPM when hardware supports it; otherwise use platform secure storage and document weaker extraction resistance.
- Pair with a physical confirmation step and owner-visible device fingerprint.
- Bind a device identity to an owner-controlled registry record, hardware revision, firmware measurement/version, capability manifest, and revocation status.
- A device key proves possession of a key, not that the device is safe or genuine. Hardware attestation is a separate, optional evidence source.
- Lost device: mark revoked centrally; for offline peers, display last revocation checkpoint and restrict high-risk actions until refreshed.

### 4.5 Agent/workload identity

- Every agent instance gets its own identity and narrowly scoped workload credential.
- Bind identity to agent role, signed software/build provenance where available, provider/model metadata, environment, assigned task, and permission policy.
- Do not let agents mint identities, elevate roles, or approve their own actions.
- Agent credentials expire quickly and are renewable only by a trusted control plane after policy checks.
- Record task ID, delegation chain, tool/action, result status, and approval reference. Do not store hidden chain-of-thought.

### 4.6 Credential interoperability

- Adopt W3C VC Data Model 2.0 as a candidate data model for portable attestations.
- Use OpenID4VP/VCI and a tested profile such as HAIP only where interoperability with issuers/wallets is required.
- Verify proof, issuer trust, credential status/expiry, subject binding, audience/purpose, and local policy. A signature alone does not make a claim true.
- Prefer minimal disclosure. Avoid putting stable global identifiers or unnecessary personal attributes into routine service interactions.
- DID support should be pluggable by method; maintain a private internal subject ID regardless of DID availability.

## 5. Key lifecycle and recovery

Key inventory must identify purpose, owner, algorithm, storage, creation date, rotation trigger, expiry, backup/recovery path, and revocation status.

| Key class | Purpose | Lifecycle |
|---|---|---|
| Owner authenticator key | Prove account control | Enroll multiple; revoke lost key; re-enroll after recovery |
| Account signing/recovery key | High-impact identity/key operations | Offline or hardware-backed; distinct from login key; rotate after suspected exposure |
| Device key | Authenticate one node | Per-device; rotate/revoke independently; factory reset must not restore fleet-wide secrets |
| Agent/workload key | Authenticate service instance | Short-lived; auto-rotate; revoke by workload and task |
| Credential issuer key | Sign credentials | Issuer-managed; verify status and key history; Genesis must not impersonate issuers |
| DID verification/recovery key | DID method operations | Method-specific; recovery key never reused for routine signing |

W3C DID Core 1.1 explicitly notes that recovery is method-specific and no common recovery mechanism applies to all DID methods. Therefore Genesis must not assume “DID recovery” is solved by the standard. Use separate recovery material, planned key rotation and revocation, and test recovery before trusting a method.

## 6. Threat and failure analysis

| Threat | Consequence | Required mitigation / test |
|---|---|---|
| Phishing / fake origin | Account takeover | WebAuthn origin/RP-ID checks; phishing simulation; no OTP-only high-risk recovery |
| Lost/stolen phone | Unauthorized session/device access | Screen lock, authenticator revocation, remote session revoke, recovery drill |
| Recovery channel takeover | Permanent owner lockout or attacker takeover | Multi-factor recovery, delays/notifications, independent recovery material, abuse testing |
| Agent prompt injection | Agent uses authority outside task | Tool-side policy enforcement, scoped grants, untrusted input isolation, approval gate tests |
| Stolen service credential | Backend impersonation | Short TTL, secret manager, workload identity, rotation, blast-radius limits |
| Device cloning/key extraction | Rogue node joins network | Per-device keys, secure hardware where feasible, physical pairing, revocation and anomaly checks |
| DID resolver/issuer compromise | False or unavailable identity assertions | Trust registry, issuer policy, cached signed metadata/status with expiry, multiple resolver options |
| Correlation/linkability | Cross-service tracking | Pairwise/purpose-specific identifiers, selective disclosure, minimal metadata, retention limits |
| Offline revocation lag | Revoked device/agent still trusted locally | Revocation checkpoint age; restrict high-risk offline actions; reconcile on reconnect |
| PQ transition mismatch | Long-lived signatures become vulnerable or incompatible | Crypto inventory, algorithm agility, versioned key IDs, dual verification during planned migration |
| Clock rollback / expiry bypass | Stale grants accepted | Trusted time strategy, monotonic counters where possible, bounded offline validity, fail-safe expiry behavior |

## 7. Post-quantum relevance

Identity is directly affected because signatures, key establishment and long-lived trust records depend on public-key cryptography. NIST's FIPS 203/204/205 provide standardized PQ building blocks, and NIST's current migration guidance calls for inventory and transition planning toward 2035, with high-risk systems earlier.

Genesis should:
- Inventory every signature, key agreement, certificate, authenticator, firmware-signing and credential-proof algorithm.
- Make algorithm identifiers and key versions explicit in records and protocols.
- Avoid designing new long-lived identity formats that hard-code one classical algorithm.
- Track PQ support in WebAuthn/platform authenticators and credential ecosystems; do not claim passkeys are already quantum-resistant.
- Evaluate hybrid classical + PQ key establishment/signatures only through reviewed protocol/library support, not custom combinations.
- Preserve migration evidence and permit re-issuance/re-binding of device identities.

Quantum-inspired computation adds no demonstrated security benefit to identity management. Do not use quantum terminology as a substitute for cryptographic analysis.

## 8. Privacy, accessibility and governance

- Support people who cannot use biometrics, touch, small screens, or complex recovery flows; provide accessible security-key and assisted-but-non-custodial options.
- Do not require government identity proofing for ordinary low-risk Genesis accounts.
- Separate verified civil identity from pseudonymous participation where possible.
- Explain what each credential proves, who issued it, what will be disclosed, and how long records remain.
- Do not expose family member identities or sensitive attributes in public DIDs by default.
- Organizations and cooperatives need role and membership credentials, but governance decisions must remain auditable and contestable.

## 9. Cost and dependency inventory (desk estimate, not vendor quote)

| Component | Initial cost path | Dependency / lock-in risk |
|---|---|---|
| WebAuthn/passkeys | Standards and browser APIs; reviewed libraries | Browser/platform behavior; maintain recovery and alternate authenticators |
| Account service | Self-hosted open-source or replaceable managed service | Operational burden, patching, email delivery, abuse monitoring |
| Device key storage | Existing phone security hardware; secure element for future nodes | Hardware capability and supply chain |
| VC/DID interoperability | Open standards and libraries | DID method/resolver and issuer ecosystem selection |
| Workload identity | SPIFFE-compatible stack or narrow internal adapter | Deployment/PKI operational complexity |
| PQ crypto | NIST-standardized algorithms through maintained libraries | Hardware/software compatibility and larger keys/signatures |

No paid service is required for this research stage. Do not purchase hardware or services until a tested bill of materials and operating-cost model exists.

## 10. Existing Genesis fit and prior-record reconciliation

The current Command Universe architecture already calls for distinct owner, agent, device and service identities and explicit permission levels. The prior private-core branch proposes Supabase Auth/JWT as an initial backend path. That is a possible adapter, not the identity architecture itself.

The prior Dimension Core / Genesis Seed material describes a persistent Seed identifier, per-node identity reference, capability manifest, creator attribution separated from device security credentials, and lifecycle transitions through authentication, commissioning, offline operation and reconciliation. Preserve this distinction: a hardware Seed identity is not the owner's account credential.

Relevant prior Library records found:
- `DC_IP_001_RevA_Invention_Disclosure_Patent_Preparation.docx` — Seed/Node identity, capability manifest, creator attribution and device lifecycle.
- `Dimension_Core_Foundation_Package_v1.docx` — Genesis Seed GS-001 as a reusable identity nucleus.
- `ContribuCore_PT_001_Prior_Art_and_Patent_Strategy.docx` — prior-art cautions and candidate combinations; not a legal opinion.
- `ContribuCore_CC_SHIELD_November_2026_Review.md` — device zones, offline revocation lag, key rotation, signed updates and recovery.

## 11. Acceptance gates for the first identity prototype

No live user accounts or personal data in the first prototype. Use synthetic users, devices and agents.

1. Create two synthetic owner accounts and demonstrate isolation.
2. Enroll two authenticators for one owner; revoke one and prove it cannot authenticate.
3. Recover an account using the documented recovery process; prove recovery does not silently grant an attacker access.
4. Issue a task-scoped agent grant; prove it cannot read another project or invoke an unapproved action.
5. Pair a synthetic device, revoke it, and test online and stale-offline behavior.
6. Verify a sample VC from a test issuer; reject tampered, expired, wrong-subject and untrusted-issuer credentials.
7. Export identity metadata without exporting private keys; restore only through the documented owner-controlled key process.
8. Record algorithm inventory and PQ migration fields; do not claim PQ readiness until actual end-to-end support is tested.

Evidence labels: desk research = YELLOW; interface/design implemented = BLUE; reproducible software test = GREEN only for the exact test; physical security test = separate evidence class.

## 12. Open questions

- Which first-release user experience is simplest and safest on the owner's iPhone?
- Should the first account service be self-hosted from day one, or use a replaceable provider adapter until operational maintenance is proven?
- Which secure-element/TPM options fit future Home Hub and ESP32-class devices?
- Which DID method, if any, meets the required privacy, resolver availability, governance and recovery model?
- Which workload identity implementation is proportionate to the first small deployment?
- What recovery quorum is usable without creating coercion, family privacy or single-person lockout risks?
- What platform support exists for PQ authenticators and credential proofs at the time implementation begins?

## 13. Next bounded milestone

Build a **synthetic identity contract and threat-test harness** before choosing a live authentication provider. Define schemas for Owner, Authenticator, Device, Agent, Credential, Grant, Revocation and AuditEvent; then test authorization and revocation semantics without passwords, real keys, personal data or external accounts.

**No implementation, deployment, external contact, account mutation, purchase, or key generation was performed by this research task.**
