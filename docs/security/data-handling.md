# Security and Data Handling Baseline

**Status:** Initial policy baseline; not a security certification or completed security implementation.

## Core rules

- Collect the minimum data required for a clearly stated purpose.
- Prefer local processing and user-controlled storage when practical.
- Encrypt data in transit and at rest using established, maintained implementations.
- Do not invent custom cryptography as a replacement for reviewed standards.
- Use least privilege and separate public, private, and administrative functions.
- Require human confirmation for consequential or irreversible actions.
- Keep auditable records of privileged actions while minimizing personal data in logs.

## Secrets

Never commit API keys, passwords, access tokens, private keys, recovery codes, session cookies, or credential files. Use a supported secret manager or environment variables in private development environments. If a secret is exposed, revoke or rotate it immediately and assess the scope of exposure. Removing it from the latest commit does not guarantee it is gone from repository history or caches.

## Personal and sensitive information

Do not place personal medical, financial, identity, location, or family records in this public repository. Use synthetic examples for demonstrations. Obtain informed permission before collecting or sharing anyone's information. Define retention and deletion rules before building a data collection feature.

## Model and tool safety

- Treat external content and model output as untrusted input.
- Validate structured output against strict schemas.
- Do not allow prompt text to grant permissions.
- Separate planning from execution.
- Apply authorization checks at the execution boundary.
- Log the action, permission basis, and result without exposing secrets.
- Provide a stop mechanism and safe recovery path.

## Hardware safety

Before connecting hardware, verify the exact board, pinout, logic voltage, current limits, power source, and sensor requirements. Disconnect power before changing wiring. Do not connect unknown pins or external loads based on assumed board similarity. Test low-risk functions first and isolate experimental nodes from sensitive networks.

## Incident response

1. Stop the affected operation and isolate the component if safe.
2. Preserve relevant logs and record the time and observed symptoms.
3. Revoke exposed credentials and disable compromised access.
4. Assess affected systems and data.
5. Restore from a known-good state.
6. Document root cause, remediation, and follow-up tests.

## Before public release

Review for secrets, personal data, internal addresses, unpublished security details, copyrighted assets, misleading capability claims, and unapproved IP or license terms. This baseline needs periodic review as the system evolves.
