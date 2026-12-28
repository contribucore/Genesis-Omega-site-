# GON-002 — Distributed Information and Transfer Architecture
**Program:** Genesis Omega / Knowledge and Memory / Omega Network  
**Status:** YELLOW — architecture research; no implementation or scale claim.  
**Created:** 2026-12-27

## 1. Objective
Move large information collections efficiently across user-controlled devices and authorized network paths without making one central database the system's sole source of truth.

## 2. Design principle
**Keep data close to its owner; move verified pieces only when needed.** A distributed design still needs storage, indexes, routing metadata, bandwidth, and recovery. The goal is to avoid one mandatory central repository, not pretend those functions disappear.

## 3. Proposed components
1. **Local vault:** encrypted user-controlled files and metadata on a user's device or Home Hub.
2. **Content identity:** split files into chunks; identify chunks and manifests with cryptographic content hashes. A content ID verifies what arrived; it does not prove who is authorized to read it.
3. **Manifest and provenance:** signed manifests describe chunk order, version, owner, source, timestamps, permissions, and integrity hashes.
4. **Distributed discovery:** locate peers that hold requested content through a distributed index or peer discovery. Discovery metadata must not expose private file names or sensitive relationships.
5. **Transfer engine:** request only missing chunks; support parallel sources where appropriate, pause/resume, retries, integrity checks, prioritization, and bandwidth caps.
6. **Replication policy:** owner chooses whether data remains on one device, is copied to named trusted devices, or is shared with a community. Replication is never automatic for private data.
7. **Version and conflict manager:** immutable versions, append-only change records, deterministic merge where safe, and human resolution for ambiguous edits.
8. **Search/index layer:** local searchable indexes first; optional federated indexes reveal only explicitly shared metadata. Search indexes are rebuildable, not the only copy of content.
9. **Transport adapters:** local Wi-Fi/Ethernet, authorized broadband/cellular, peer-to-peer transports, and future GON-001 relays.
10. **Recovery and portability:** export manifests and content in documented formats; verify backups; allow transfer over removable media when networks are unavailable.

## 4. Candidate technologies to compare
- **IPFS / IPLD / libp2p:** content-addressed blocks, peer discovery, and peer-to-peer exchange. Evaluate pinning/retention, private-network controls, metadata exposure, mutable naming, and operational complexity.
- **BitTorrent-style chunk transfer:** mature swarming concepts for distributing large public or explicitly shared files; not a private identity/permission system by itself.
- **Syncthing-style device synchronization:** useful comparison for trusted-device folder replication and conflict handling; not a universal federated knowledge database.
- **SQLite / local files:** suitable for a local catalog/index and metadata cache; do not make one shared SQLite file the distributed network's database.
- **CAR archives / removable media:** useful for offline bulk transfer and verifiable import/export.

## 5. Security and privacy boundaries
- Encrypt private content before replication; distribute decryption keys separately to authorized recipients.
- Authenticate peers and sign manifests; validate hashes on receipt.
- Separate content identity, authorization, confidentiality, and availability. A hash provides integrity identity, not secrecy or permission.
- Minimize exposed metadata: peer presence, requested CIDs, file sizes, access patterns, and replication relationships can reveal information.
- Use explicit sharing scopes, expiry/revocation policy, quotas, rate limits, abuse response, and audit trails.
- Do not use public distributed networks for confidential material unless threat modeling and encryption/key management have been reviewed.
- Never treat availability on peers as a guarantee of permanent preservation. Important content needs verified, independent backups.

## 6. Large-transfer optimization sequence
1. Inventory data and identify duplicate content.
2. Compress only where beneficial; avoid recompressing already-compressed media or archives.
3. Chunk large objects and maintain signed manifests.
4. Transfer only missing chunks; verify every chunk and final reconstruction.
5. Resume interrupted transfers and allow scheduling by urgency, cost, and available link.
6. Use multiple authorized peers or gateways where safe and useful.
7. Cache popular public/shared content near consumers; respect owner retention and deletion policies.
8. Measure throughput, CPU, memory, disk writes, energy, retransmissions, and end-to-end completion time.

## 7. Phased proof plan
**Phase A — local proof:** build a manifest + chunk + hash + resume tool for two local folders/devices. Test corruption, duplicate chunks, interruption, and exact reconstruction.
**Phase B — trusted device sync:** synchronize only an explicit test folder between authorized devices; test conflict and revocation.
**Phase C — peer transfer:** compare IPFS/libp2p with simpler HTTPS or LAN transfer for speed, reliability, privacy, and operational burden.
**Phase D — federated knowledge:** exchange signed manifests and selected indexes between trusted Genesis nodes; retain local ownership and access policy.
**Phase E — scale study:** test multi-peer distribution and cache efficiency with synthetic/public test datasets before real private data.

## 8. Acceptance criteria
- File reconstructed byte-for-byte and final hash matches.
- Interrupted transfer resumes without restarting completed chunks.
- Duplicate chunks are not transferred again when verified locally.
- Unauthorized peers cannot decrypt protected test data.
- Revoked peers cannot obtain newly shared content or updated keys.
- Conflicts are visible; no silent overwrite.
- Local search and access still work offline.
- Export and restore tested on a second device.
- Resource and network measurements are recorded against a baseline.

## 9. Decision
Start with a simple local proof of chunked, verified, resumable transfer. Evaluate IPFS/libp2p as a candidate subsystem, not as an automatic whole-system answer. Avoid blockchain unless a specific trust or coordination requirement justifies its cost.

## 10. References
- IPFS architecture and content addressing: https://docs.ipfs.tech/concepts/how-ipfs-works/
- IPFS limitations and what it is not: https://docs.ipfs.tech/concepts/what-is-ipfs/
- libp2p networking framework: https://libp2p.io/docs
- IPFS comparisons: https://docs.ipfs.tech/concepts/comparisons/

**Evidence label:** YELLOW. The component patterns exist in deployed systems; Genesis integration, privacy guarantees, user experience, performance, and operating cost require testing.
