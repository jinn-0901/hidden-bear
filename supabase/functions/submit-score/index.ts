// Supabase Edge Function: submit-score
// Deploy with SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY as server secrets.
// Authenticated users only. Server-side limits and unique game_id prevent replay.
// A fully authoritative game requires game sessions/tile checks to be handled server-side.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const auth = req.headers.get("Authorization") || "";
    const admin = createClient(url, key);
    const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
    const { data: { user }, error: authError } = await userClient.auth.getUser();
    if (authError || !user) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401, headers: cors });
    const body = await req.json();
    const { game_id, score, level, tries, elapsed_seconds } = body;
    if (!game_id || !Number.isInteger(score) || !Number.isInteger(level) || !Number.isInteger(tries) || !Number.isInteger(elapsed_seconds)) return new Response(JSON.stringify({ error: "Invalid input" }), { status: 400, headers: cors });
    // Conservative sanity checks. For tamper-proof scoring, server-authoritative game sessions must be implemented.
    if (score < 0 || score > 100000 || level < 1 || level > 100 || tries < 1 || tries > 64 || elapsed_seconds < 0 || elapsed_seconds > 3600) return new Response(JSON.stringify({ error: "Score rejected" }), { status: 400, headers: cors });
    const { data, error } = await admin.from("scores").insert({ user_id: user.id, game_id, score, level, tries }).select().single();
    if (error) return new Response(JSON.stringify({ error: error.code === "23505" ? "Already submitted" : "Could not save score" }), { status: error.code === "23505" ? 409 : 400, headers: cors });
    return new Response(JSON.stringify({ ok: true, score: data.score }), { headers: { ...cors, "Content-Type": "application/json" } });
  } catch { return new Response(JSON.stringify({ error: "Bad request" }), { status: 400, headers: cors }); }
});
