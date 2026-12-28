import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigin = Deno.env.get("GENESIS_ALLOWED_ORIGIN") ?? "null";
const corsHeaders = {
  "Access-Control-Allow-Origin": allowedOrigin,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const authorization = req.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return json({ error: "Sign-in required" }, 401);

  const url = Deno.env.get("SUPABASE_URL");
  const anon = Deno.env.get("SUPABASE_ANON_KEY");
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const aiKey = Deno.env.get("OPENAI_API_KEY");
  if (!url || !anon || !service || !aiKey) {
    return json({ error: "Server setup is incomplete. Ask the administrator to check secrets." }, 503);
  }

  // Validate the caller; never trust a user_id supplied by the browser.
  const userClient = createClient(url, anon, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: { user }, error: authError } = await userClient.auth.getUser();
  if (authError || !user) return json({ error: "Your session is invalid. Please sign in again." }, 401);

  let payload: { conversationId?: string; message?: string };
  try { payload = await req.json(); }
  catch { return json({ error: "Request body must be valid JSON." }, 400); }

  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  if (!message || message.length > 20000) {
    return json({ error: "Message must contain 1–20,000 characters." }, 400);
  }

  const admin = createClient(url, service, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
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
    .select("role, content").eq("conversation_id", conversationId)
    .eq("user_id", user.id).order("created_at", { ascending: true }).limit(30);
  if (historyError) return json({ error: "Could not load conversation history." }, 500);

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: "Bearer " + aiKey, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: Deno.env.get("GENESIS_MODEL") ?? "gpt-4.1-mini",
      messages: [
        { role: "system", content: "You are Genesis, an assistant within the ContribuCore Genesis Omega project. Be truthful about capabilities, distinguish verified facts from proposals, protect privacy, and never claim actions you have not completed." },
        ...(history ?? []).map((item) => ({ role: item.role, content: item.content })),
      ],
    }),
  });
  if (!response.ok) {
    return json({ error: "Your message was saved, but the AI provider did not respond. Try again later.", conversationId }, 502);
  }

  const result = await response.json();
  const reply = result.choices?.[0]?.message?.content;
  if (typeof reply !== "string" || !reply.trim()) {
    return json({ error: "The AI provider returned an empty response.", conversationId }, 502);
  }

  const { error: replyError } = await admin.from("genesis_messages").insert({
    conversation_id: conversationId, user_id: user.id, role: "assistant", content: reply,
  });
  if (replyError) return json({ error: "Genesis replied, but could not save the reply.", conversationId }, 500);

  await admin.from("genesis_conversations").update({ updated_at: new Date().toISOString() })
    .eq("id", conversationId).eq("user_id", user.id);
  return json({ conversationId, reply });
});
