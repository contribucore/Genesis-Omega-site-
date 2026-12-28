import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const MAX_MESSAGE_CHARS = 8000;
const MAX_BODY_BYTES = 16000;
const MAX_HISTORY_CHARS = 24000;
const MAX_OUTPUT_TOKENS = 800;
const PROVIDER_TIMEOUT_MS = 45000;
const allowedOrigin = Deno.env.get("GENESIS_ALLOWED_ORIGIN");
const corsHeaders = {
  ...(allowedOrigin ? { "Access-Control-Allow-Origin": allowedOrigin } : {}),
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
  "Cache-Control": "no-store",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});

async function readBodyLimited(req: Request): Promise<string | null> {
  const declaredLength = Number(req.headers.get("Content-Length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) return null;
  const reader = req.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

Deno.serve(async (req) => {
  if (!allowedOrigin || !/^https:\/\//.test(allowedOrigin)) {
    return json({ error: "The server origin has not been configured." }, 503);
  }
  if (req.headers.get("Origin") !== allowedOrigin) return json({ error: "Origin not allowed." }, 403);
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);
  if (!(req.headers.get("Content-Type") ?? "").toLowerCase().startsWith("application/json")) {
    return json({ error: "Content-Type must be application/json." }, 415);
  }
  const authorization = req.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return json({ error: "Sign-in required." }, 401);
  const url = Deno.env.get("SUPABASE_URL");
  const anon = Deno.env.get("SUPABASE_ANON_KEY");
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const aiKey = Deno.env.get("OPENAI_API_KEY");
  if (!url || !anon || !service || !aiKey) return json({ error: "Server setup is incomplete." }, 503);

  try {
    const userClient = createClient(url, anon, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: { user }, error: authError } = await userClient.auth.getUser();
    if (authError || !user) return json({ error: "Your session is invalid. Please sign in again." }, 401);

    const rawBody = await readBodyLimited(req);
    if (rawBody === null) return json({ error: "Request is too large." }, 413);
    let payload: { conversationId?: string; message?: string };
    try { payload = JSON.parse(rawBody); } catch { return json({ error: "Request body must be valid JSON." }, 400); }
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return json({ error: "Request body must be a JSON object." }, 400);
    }
    const message = typeof payload.message === "string" ? payload.message.trim() : "";
    if (!message || message.length > MAX_MESSAGE_CHARS) {
      return json({ error: "Message must contain 1–8000 characters." }, 400);
    }
    if (payload.conversationId !== undefined &&
      (typeof payload.conversationId !== "string" ||
       !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(payload.conversationId))) {
      return json({ error: "Conversation ID is invalid." }, 400);
    }

    const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: quotaRows, error: quotaError } = await admin.rpc("consume_genesis_chat_quota", { p_user_id: user.id });
    if (quotaError || !quotaRows?.length) return json({ error: "Usage protection is temporarily unavailable." }, 503);
    const quota = quotaRows[0];
    if (!quota.allowed) {
      return new Response(JSON.stringify({
        error: quota.reason === "daily_limit" ? "Daily message limit reached. Please try again tomorrow."
          : "You're sending messages too quickly. Please wait a moment.",
      }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json",
        "Retry-After": String(quota.retry_after_seconds ?? 60) } });
    }

    let conversationId = payload.conversationId;
    if (conversationId) {
      const { data, error } = await admin.from("genesis_conversations")
        .select("id").eq("id", conversationId).eq("user_id", user.id).maybeSingle();
      if (error || !data) return json({ error: "Conversation not found." }, 404);
    } else {
      const { data, error } = await admin.from("genesis_conversations")
        .insert({ user_id: user.id, title: message.slice(0, 72) }).select("id").single();
      if (error || !data) return json({ error: "Could not create conversation." }, 500);
      conversationId = data.id;
    }
    const { error: saveError } = await admin.from("genesis_messages").insert({
      conversation_id: conversationId, user_id: user.id, role: "user", content: message,
    });
    if (saveError) return json({ error: "Could not save your message." }, 500);

    const { data: history, error: historyError } = await admin.from("genesis_messages")
      .select("role, content").eq("conversation_id", conversationId).eq("user_id", user.id)
      .order("created_at", { ascending: false }).limit(30);
    if (historyError) return json({ error: "Could not load conversation history." }, 500);
    let remaining = MAX_HISTORY_CHARS;
    const boundedHistory = [];
    for (const item of history ?? []) {
      if (remaining <= 0) break;
      const content = String(item.content ?? "").slice(0, remaining);
      if (content) { boundedHistory.push({ role: item.role, content }); remaining -= content.length; }
    }
    boundedHistory.reverse();

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), PROVIDER_TIMEOUT_MS);
    let response: Response;
    try {
      response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: "Bearer " + aiKey, "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          model: Deno.env.get("GENESIS_MODEL") ?? "gpt-4.1-mini",
          max_tokens: MAX_OUTPUT_TOKENS,
          messages: [
            { role: "system", content: "You are Genesis, an assistant within the ContribuCore Genesis Omega project. Be truthful about capabilities, distinguish verified facts from proposals, protect privacy, and never claim actions you have not completed." },
            ...boundedHistory,
          ],
        }),
      });
    } catch {
      return json({ error: "The AI provider timed out or could not be reached. Your message was saved; please try again." }, 502);
    } finally { clearTimeout(timeout); }

    if (!response.ok) return json({ error: "Your message was saved, but the AI provider did not respond. Try again later." }, 502);
    let result: { choices?: Array<{ message?: { content?: unknown } }> };
    try { result = await response.json(); } catch { return json({ error: "The AI provider returned an unreadable response." }, 502); }
    const reply = result.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) return json({ error: "The AI provider returned an empty response." }, 502);

    const { error: replyError } = await admin.from("genesis_messages").insert({
      conversation_id: conversationId, user_id: user.id, role: "assistant", content: reply.slice(0, 20000),
    });
    if (replyError) return json({ error: "Genesis replied, but could not save the reply.", conversationId }, 500);
    await admin.from("genesis_conversations").update({ updated_at: new Date().toISOString() })
      .eq("id", conversationId).eq("user_id", user.id);
    return json({ conversationId, reply: reply.slice(0, 20000) });
  } catch {
    return json({ error: "An unexpected server error occurred. Please try again later." }, 500);
  }
});
