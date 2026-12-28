# ContribuCore Executive Command Center — Prototype

**Status:** Built as a browser-only prototype; not private, not deployed as a secured service, and not connected to live platforms or AI providers.

## Open it
Open `index.html` in a modern browser. It supports local project, action, and research records plus JSON export/import.

## Important limits
- This directory is in a public GitHub repository. Do not place confidential company information, customer information, personal data, passwords, API keys, or financial details here.
- User-entered records stay in that browser's local storage on that device. They do not sync to another device or to ChatGPT.
- The AI provider cards are connection placeholders. No ChatGPT or other model connection is active.
- This is not an authenticated private dashboard and must not be treated as one.

## Next engineering stages
1. Create a private deployment target and configure authentication.
2. Add a server-side API and database with role-based access, audit events, backups, and export.
3. Add secure server-side AI provider adapters. Provider keys must remain in server-side secret storage, never in browser code or Git.
4. Connect one platform at a time through official APIs and explicit account authorization.
5. Add integration tests, failure handling, revocation, and recovery procedures.

## Preservation
The prototype merges imported records with existing local records; it does not offer a delete-all control. Export backups regularly.
