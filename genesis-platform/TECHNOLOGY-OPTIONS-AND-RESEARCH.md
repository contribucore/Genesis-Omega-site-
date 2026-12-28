# Genesis Omega — Technology Options and Research Findings

**Research date:** 2026-12-27  
**Status:** Preliminary desk research. Re-check pricing, terms, versions, and security before procurement or deployment.

## 1. Integration standards

### Model Context Protocol (MCP)
Use MCP as a candidate standard for exposing approved tools and data sources to AI clients. It is not itself a complete security architecture. For HTTP-based MCP, follow the current authorization specification and OAuth security requirements. Require explicit consent, narrowly scoped permissions, token audience validation, secure token storage, and auditability.

### Agent2Agent (A2A)
Evaluate A2A for communication and task delegation between independent agents. Keep it separate from MCP: MCP is primarily a tool/context connection pattern; A2A is for agent-to-agent task communication. Do not trust remote agents by default; require identity, capability declarations, authorization, provenance, and human approval gates.

### Architecture choice
Build a provider-neutral internal task schema first. Add MCP and A2A adapters only where they solve a real integration requirement. Avoid hard-coding the whole platform to one vendor protocol.

## 2. Early hosting and database options

### Supabase
Potential fit for an early authenticated application because it bundles Postgres, authentication, storage, and APIs. Public pricing currently lists a Free tier with a 500 MB database and 1 GB file storage; free projects can pause after inactivity and do not include automatic backups. Pro is listed from $25/month and includes daily backups retained for 7 days. This is useful for development, but a free project should not hold the only copy of important company records.

### Cloudflare Workers and D1
Potential fit for low-cost edge APIs and serverless functions. Current published Workers Free allowance includes up to 100,000 requests/day; D1 publishes free allowances for rows read/written and storage. This is attractive for low-cost API hosting, but authentication, database authorization, backups, and application security still need to be deliberately designed and tested.

### Preliminary decision
Do not select a production provider solely from free-tier limits. Build a portable architecture and run a small proof of concept. Compare total cost, authentication maturity, backup/restore, exportability, logging, data location, terms, support, and operational complexity. Keep provider-specific code behind adapters.

## 3. Security requirements

- Use established identity and authentication services rather than inventing password cryptography.
- Require MFA/passkeys for founder and administrator accounts.
- Enforce authorization on the server for every resource and action.
- Keep API keys and refresh tokens server-side in a managed secret store.
- Use least privilege, explicit consent, scoped tokens, short lifetimes, and revocation.
- Treat tool and agent outputs as untrusted input.
- Prevent prompt injection from retrieved documents from becoming instructions.
- Log actions without logging secrets or unnecessary personal data.
- Back up independently and test restoration.
- Conduct threat modeling and security testing before release.

## 4. Hardware security

For supported ESP32 variants, investigate secure boot, flash encryption, device identity, secure provisioning, signed OTA updates, and recovery procedures. Confirm the exact chip/module revision before applying irreversible eFuse or security configuration. Secure boot and flash encryption can have irreversible operational consequences if configured incorrectly.

## 5. Local-first and offline architecture

Adopt a hybrid model:
- cloud services for remote access and approved coordination
- local storage for user-controlled working copies and offline continuity
- local AI where device capacity and model licensing allow
- explicit synchronization with conflict handling
- end-to-end encryption where feasible and properly designed

Do not promise a portable personal cloud or mesh network until threat models, hardware tests, and real-world range/power measurements support it.

## 6. Opportunity intelligence

Every opportunity record should include:
- source and direct link
- date discovered and last verified
- eligibility criteria
- location and entity restrictions
- deadlines
- required match or fees
- expected effort and likely value
- fraud indicators and conflicts
- status and next action

Never label an opportunity guaranteed funding. Never submit an application or share company records without founder approval.

## 7. References

- MCP specification: https://modelcontextprotocol.io/specification/2026-07-28
- MCP authorization: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
- MCP security best practices: https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices
- Google Cloud A2A overview: https://docs.cloud.google.com/agent-registry/a2a-protocol
- Supabase pricing: https://supabase.com/pricing
- Supabase backup guidance: https://supabase.com/docs/guides/platform/backups
- Cloudflare Workers pricing: https://developers.cloudflare.com/workers/platform/pricing/
- Cloudflare D1 pricing: https://developers.cloudflare.com/d1/platform/pricing/
- Espressif security overview: https://docs.espressif.com/projects/esp-idf/en/latest/esp32/security/security.html

## 8. Limitations

This is preliminary architecture research, not a penetration test, legal opinion, vendor security audit, or deployment. Re-validate official documentation and terms before implementation.
