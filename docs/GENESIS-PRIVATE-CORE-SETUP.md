# Genesis Omega — Private Core Setup

**Status: Foundation files committed to a development branch. Not deployed or security-tested.**

## What is prepared

- PostgreSQL tables for private conversations and messages.
- Row Level Security policies scoped to the signed-in user's account.
- An authenticated server-side AI chat function.
- Server-side secret handling: the service-role key and AI provider key are never intended for browser code.
- This setup guide and a path to connect the existing Genesis interface.

## What is not yet complete

- A Supabase account or project may have been started during the owner setup session, but its creation and exact project name have not been verified from the repository. Confirm the dashboard state before proceeding.
- No database migration has been applied to a live project.
- No AI provider key has been configured; API usage may cost money separately from ChatGPT.
- The existing Command Center has not yet been connected to authentication or this backend.
- No live browser, two-account isolation, penetration, backup/restore, or production security tests have been performed.
- This is not yet a permanent knowledge vault, multi-provider router, or offline sync system.

## Owner setup — phone-friendly

1. Open https://supabase.com/dashboard and check whether you are already signed in.
2. If account setup or email verification is still incomplete, finish it privately. Keep your password and verification codes to yourself.
3. Check whether a project named `genesis-omega-private` already exists. If it exists, select it and verify its name. If it does not, create it only after confirming the intended organization and free-tier settings. Save the database password in your own password manager.
4. In Project Settings → API, copy the Project URL and publishable/anon key into private setup notes. Do not put the service_role key in website code or GitHub.
5. Apply `supabase/migrations/202612280001_genesis_private_core.sql` using the Supabase SQL Editor or Supabase CLI.
6. Deploy `supabase/functions/genesis-chat/` with the Supabase CLI from a trusted computer or a reviewed deployment workflow.
7. Configure these Edge Function secrets:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-side only)
   - `OPENAI_API_KEY` (server-side only; separate API account and possible usage charges)
   - `GENESIS_MODEL` (optional; defaults to `gpt-4.1-mini`)
   - `GENESIS_ALLOWED_ORIGIN` (exact Genesis website origin)
8. Enable the desired Supabase Auth sign-in method and set the exact allowed redirect URL.
9. Connect the Command Center to Supabase Auth and call `genesis-chat` using the signed-in user's access token.
10. Test with two separate accounts and verify that neither account can access the other's conversations.

## Security gates before public launch

- Do not deploy to the public website until login, redirect URLs, CORS, RLS, and two-account isolation tests pass.
- Keep service-role and AI provider keys in server-side secrets only. Never put them in HTML, JavaScript, browser storage, GitHub, screenshots, or chat.
- Set `GENESIS_ALLOWED_ORIGIN` to the exact production origin before allowing browser requests. The function defaults to `null` until configured.
- Add rate limiting, abuse controls, account recovery, data export/deletion, monitoring, and a tested backup/restore plan before inviting other users.
- Supabase free projects can pause after inactivity and do not include automatic backups. Do not use this as the only permanent archive for important ContribuCore knowledge.
- AI API usage is separate from a ChatGPT subscription and may cost money. Do not enable paid usage without the owner's approval.

## Validation checklist

- [ ] Migration applies successfully.
- [ ] Auth sign-up, sign-in, and sign-out work.
- [ ] Account A can create and read its conversations.
- [ ] Account B cannot read, modify, or delete Account A's conversations or messages.
- [ ] Function rejects missing and invalid access tokens.
- [ ] AI key and service-role key exist only in server-side secrets.
- [ ] Chat reply persists and restores after sign-out/sign-in.
- [ ] CORS allows only the intended website origin.
- [ ] Rate limits and backup/recovery are in place.

## Rollback

This change is additive. Do not delete or overwrite existing project files to roll it back. Disable the Edge Function and remove its server secrets if necessary. Review any database rollback with the owner before deleting stored conversations.

## Portability decision

Supabase is a provisional hosted adapter, not a permanent dependency. Keep application data access behind a Genesis backend interface so another PostgreSQL-compatible provider or a self-hosted installation can replace it later. Local-first use, user-controlled export, and independent backups remain requirements.
