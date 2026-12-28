# Governance and Change Control

## Purpose

Protect the integrity of Genesis Omega while allowing steady, reviewable progress. Preserve originals and history. Prefer additive changes; never silently replace or discard prior work.

## Decision classes

- **Routine documentation:** wording, links, formatting, and clearly non-substantive corrections.
- **Technical proposal:** architecture, component choices, interfaces, or implementation direction.
- **High-impact decision:** security model, data retention, ownership, licensing, public claims, spending, external commitments, or physical safety.

Routine changes may be made through normal review. Technical proposals require evidence and review. High-impact decisions require explicit approval from the project owner before adoption.

## Status vocabulary

- **PROPOSED:** an idea under consideration.
- **IN PROGRESS:** work has started.
- **TESTED:** a defined test was performed; results are recorded.
- **VERIFIED:** evidence meets stated acceptance criteria and can be reproduced.
- **BLOCKED:** a named dependency prevents progress.
- **DEFERRED:** intentionally postponed with a reason.
- **RETIRED:** no longer active; historical record retained.

Do not use “complete,” “secure,” “production-ready,” or “verified” without a defined basis.

## Preservation rules

1. Do not delete or overwrite source material merely to tidy the repository.
2. Before editing an existing file, read its current contents and preserve its intent.
3. Use focused commits with descriptive messages.
4. Keep dated research and decision records when conclusions change.
5. Record why a decision changed and link to the superseded record.
6. Never force-push or rewrite shared history as a cleanup shortcut.

## Decision record template

- Date:
- Decision owner:
- Status:
- Context / problem:
- Options considered:
- Evidence and sources:
- Risks and trade-offs:
- Decision:
- Validation / acceptance criteria:
- Review date:

## Public/private boundary

The public repository should contain only material approved for public release. Keep secrets, personal data, private family information, sensitive security details, credentials, and confidential business material out of public commits. Public visibility is not an IP license.

## Release and change review

Before a release or major merge, check documentation accuracy, link validity, accessibility, dependency risk, security exposure, test evidence, and owner approval for high-impact changes.
