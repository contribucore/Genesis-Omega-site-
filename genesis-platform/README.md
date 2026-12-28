# Genesis Omega Platform Shell

**Status:** Visual foundation prototype on a review branch. It is not an authenticated app and is not connected to live services.

## Preview locally
Open `index.html` in a modern browser. The layout is mobile-first and includes Home, AI Bridge, Live Operations, Permissions, and Knowledge Library views.

## Safety boundary
- This is a public repository and the prototype contains no private company or personal records.
- Do not enter secrets, personal data, customer data, or confidential plans.
- No authentication, server, database, AI provider API, iPhone control, live telemetry, or audit backend is implemented.
- Status labels are explicit; no provider or data feed is represented as connected.
- The permissions view documents the intended least-privilege design; it does not enforce permissions.

## Next engineering gates
1. Select a private deployment and identity/authentication provider.
2. Build server-side authorization, roles, audit events, encrypted storage, backups and tested recovery.
3. Implement the AI bridge using official provider interfaces, server-side secrets and user-approved scopes.
4. Add live source adapters with timestamps, freshness, provenance and conflict detection.
5. Add tests, revocation, monitoring and rollback before connecting sensitive accounts or devices.

Do not publish a production command center from this static shell.