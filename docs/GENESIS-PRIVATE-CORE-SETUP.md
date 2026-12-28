# Genesis Omega — Private Core Setup

**Status: Review branch only. Code and safeguards prepared; not deployed, connected, or security-tested.**

## What is prepared

- Private conversation/message tables with per-user Row Level Security (RLS).
- A composite ownership constraint so a message cannot reference another user's conversation.
- An authenticated server-side AI chat function; provider and service-role secrets stay server-side.
- Atomic per-account quotas: 10 requests per minute and 100 per UTC day.
- Bounded request size, message length, conversation history, model output, and provider timeout.
- Exact-origin CORS enforcement that fails closed until configured.

## What is not complete

- The actual Supabase project and its migration state must be checked in the owner's dashboard.
- No migration has been applied to a live database; no function has been deployed.
- No API key is configured. Provider API usage is separate from ChatGPT and can cost money.
- The Command Center is not connected to authentication or this backend.
- No live two-account isolation, browser, load, abuse, penetration, backup/restore, or end-to-end test has been performed.
- This is not yet a permanent knowledge vault, multi-provider router, autonomous agent system, or offline sync system.

## Owner setup — phone-friendly

1. Open https://supabase.com/dashboard and confirm the selected organization and project.
2. Check whether genesis-omega-private already exists. If it exists, select it and verify its name. If not, create it only after confirming the intended organization and free-tier settings.
3. Before applying SQL, inspect migration history. Apply the original migration 202612280001_genesis_private_core.sql only if it has not already been applied.
4. Apply the new quota migration 202612280002_genesis_chat_quotas.sql after the original schema migration. Do not blindly rerun either migration.
5. Keep database credentials in your own password manager. Never send passwords, verification codes, service-role keys, or provider API keys in chat.
6. Configure Edge Function secrets privately: SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY (server-side only), OPENAI_API_KEY (server-side only; paid API usage may occur), GENESIS_MODEL (optional; defaults to gpt-4.1-mini), and GENESIS_ALLOWED_ORIGIN (exact HTTPS origin; no path or trailing slash).
7. Deploy supabase/functions/genesis-chat/ from a trusted computer using the Supabase CLI or a reviewed deployment workflow.
8. Enable the chosen Supabase Auth sign-in method and configure the exact redirect URL.
9. Connect the Command Center to Supabase Auth and call the function using the signed-in user's access token.
10. Test with two separate accounts and verify neither account can access the other's records.

## Safeguards and limits

- Per authenticated account: 10 requests per minute and 100 per UTC day. These are initial conservative defaults; adjust only after usage testing.
- These are account-level limits, not a complete defense against distributed abuse or multiple-account abuse. Add platform-level monitoring and an owner-controlled billing alert/spending limit where available before public launch.
- Each user message is limited to 8,000 characters; request bodies to 16 KB; history context to 24,000 characters; model output to 800 tokens; provider requests time out after 45 seconds.
- Exact-origin CORS is required. Requests are rejected until GENESIS_ALLOWED_ORIGIN is set to the exact HTTPS origin. CORS is a browser boundary, not authentication; JWT validation and RLS remain mandatory.
- The function must keep verify_jwt = true. Never expose service-role or AI provider keys in HTML, JavaScript, browser storage, GitHub, screenshots, or chat.
- Add abuse monitoring, account recovery, data export/deletion, and tested backup/restore before inviting users.
- Supabase free projects may pause after inactivity and should not be treated as the only permanent archive. Keep independent, owner-controlled exports.
- Do not enable paid provider usage or upgrade infrastructure without explicit owner approval.

## Validation checklist

- [ ] Confirm project name, organization, region, and plan.
- [ ] Confirm original schema migration is applied exactly once.
- [ ] Apply quota migration and verify the function is executable only by service_role.
- [ ] Verify RLS and cross-user ownership with two separate accounts.
- [ ] Verify missing/invalid JWTs are rejected.
- [ ] Verify unconfigured and incorrect origins are rejected.
- [ ] Verify request/body/history/output bounds and timeout behavior.
- [ ] Verify request 11 in one minute is rejected; daily quota is tested safely in a test environment.
- [ ] Verify secrets exist only in server-side function settings.
- [ ] Verify backups, restore, monitoring, and billing controls before public access.
- [ ] Run mobile and desktop end-to-end tests before any production launch.

## Rollback

Keep this work on the review branch until validation passes. If deployed, disable the Edge Function and remove its server secrets to stop AI requests. Do not delete conversation or quota data without owner review. The quota table can be retained for audit or removed later through a separately reviewed migration.

## Portability

Supabase is a provisional hosted adapter, not a permanent dependency. Keep the application behind a Genesis backend interface, support owner-controlled exports, and maintain an independent archive so another PostgreSQL-compatible provider or self-hosted system can replace it later.
