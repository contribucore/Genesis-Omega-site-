# GCR-001 — Genesis Continuity & Recovery Guide

**Status:** BLUEPRINT / manual recovery procedure  
**Purpose:** Make it easy to return to the same Genesis work, recover context, and avoid accidental restarts or duplicate setup.

## The three places to keep

1. **Command Center Launchpad:** https://contribucore.github.io/Genesis-Omega-site-/command-center-prototype/toolbox.html
2. **Taskmaster workspace:** https://contribucore.github.io/Genesis-Omega-site-/command-center-prototype/taskmaster.html
3. **Private-core setup/review:** https://github.com/contribucore/Genesis-Omega-site-/pull/2

Bookmark the Launchpad on the device. It links to Taskmaster, the setup guide, Supabase, the repository, and the draft review. Keep the Taskmaster URL as a second bookmark.

## Start-of-session recovery routine

1. Open the Launchpad bookmark.
2. Open Taskmaster and review the current jobs, tasks, blockers, and pending approvals.
3. Open the latest exported Taskmaster backup if local records are missing. Import it only after confirming it is the intended backup; import merges records and may create duplicates if the same backup is imported repeatedly.
4. Review this guide and the Genesis Master Index.
5. Resume the first unfinished task. Do not recreate an organization, project, database, or migration merely because a page looks empty.
6. For Supabase, sign in with the original account and original sign-in method. Confirm the organization and project name before changing anything. Inspect migration history and existing tables before running SQL.
7. Record the new stopping point in Taskmaster before ending the session.

## End-of-session checkpoint

Create or update one Taskmaster job/task with:
- What was actually completed (and evidence)
- Current screen/page and exact project/branch
- What remains
- The next single action
- Any blockers or approvals required
- Date/time of checkpoint
- Links to relevant files or pull requests

Export a fresh JSON backup after meaningful Taskmaster changes. Save it somewhere the user controls, such as Files or a local folder. Do not rely on browser storage as the only copy.

## Recovery if the browser or device changes

- Taskmaster v1 stores data in that browser's local storage. It does not automatically sync between devices or browsers.
- Use the most recent exported JSON backup to restore records with Taskmaster's Import backup control.
- Keep the original backup unchanged. Make a separate new export after restoration.
- If no backup exists, use the GitHub PR, Master Index, and this guide to reconstruct the project state. Do not invent completed work; label uncertain items YELLOW.
- Browser history/bookmarks help reopen pages but do not restore local Taskmaster data.

## Security and approval boundaries

- Never put passwords, one-time codes, recovery codes, API keys, service-role keys, or sensitive personal/customer information in Taskmaster, GitHub issues, or chat.
- Never create duplicate Supabase organizations/projects to solve a sign-in problem.
- Never rerun migrations blindly. Inspect database state first.
- No spending, paid API use, external messages, production deployment, destructive changes, legal filings, or hardware flashing without explicit owner approval for that exact action.
- A checkbox or status label is a human note, not proof. GREEN requires recorded test evidence.

## Current known stopping point (update as work progresses)

- Repository: `contribucore/Genesis-Omega-site-`
- Development branch: `genesis-private-core-foundation`
- Draft PR: https://github.com/contribucore/Genesis-Omega-site-/pull/2
- Supabase target project name: `genesis-omega-private`
- Last known state: private-core files and migrations were prepared in the development branch; actual Supabase project access, migration state, deployment, authentication, and end-to-end validation remain unconfirmed.
- Next action: recover access to the original Supabase account/organization, then verify the project and migration history before any database change.

## Limitation

This is a documented, manual continuity system. Taskmaster currently uses browser-local storage and is not connected to cloud sync, automated snapshots, or background recovery monitoring. Those require later authenticated backend implementation and tests.
