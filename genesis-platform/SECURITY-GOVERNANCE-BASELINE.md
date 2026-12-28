# Genesis Omega — Security and Governance Baseline

**Status:** Policy baseline for future implementation; not a security certification.

## Founder and company protection

- Company ownership, founder authority, succession, and IP assignments must be reflected in appropriate company and legal documents.
- Do not assume platform access credentials establish legal ownership.
- Keep a dated inventory of names, logos, designs, inventions, source files, contracts, and contributors.
- Record authorship, assignment status, creation dates, disclosures, and registration status.
- Obtain legal review for trademark clearance, filings, invention disclosures, contributor agreements, and succession instruments.

## Identity and access

- Use a reputable authentication service with MFA/passkeys where available.
- Separate founder, administrator, contributor, auditor, and service-agent roles.
- Apply least privilege and deny by default.
- Require separate approval for privilege elevation.
- Maintain secure account recovery that does not rely on one device or one person.
- Revoke sessions and credentials promptly when access ends.

## Data protection

- Keep public marketing content separate from private operations.
- Encrypt data in transit and at rest.
- Keep secrets in a managed server-side secret store.
- Do not commit API keys, passwords, private customer data, or recovery codes to source control.
- Minimize data sent to third-party AI services.
- Define retention, deletion, export, and incident-response policies.

## Audit and approvals

Log security-relevant events, including:
- sign-in and recovery events
- role and permission changes
- AI-provider submissions
- data exports and sharing
- publishing and external communications
- financial actions
- deletion and retention changes

Logs should be tamper-resistant and must not expose secrets.

## Backup and recovery

- Maintain encrypted backups independent of the primary host.
- Keep versioned copies of critical documents and source code.
- Test restoration on a schedule.
- Document recovery contacts and authority.
- Preserve an offline copy of critical company records.

## Public repository rule

The existing GitHub repository is public. Only publish material explicitly classified as public. Do not place confidential architecture, credentials, customer information, unreleased invention details, or private governance documents in it.

## Incident response

1. Contain the affected account, key, device, or service.
2. Revoke exposed credentials and sessions.
3. Preserve evidence and relevant logs.
4. Assess affected data and obligations.
5. Restore from verified backups.
6. Notify affected parties or authorities where legally required.
7. Record corrective actions and test them.

## Release gate

No feature may be described as secure or production-ready until authentication, authorization, data handling, logging, backup, recovery, and relevant threat tests have been completed and documented.
