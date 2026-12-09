import "server-only";
import { headers } from "next/headers";
import { adminClient } from "./supabase/admin";

// Proof link views (5 Dec 2026; supabase/021_proof_views.sql). When someone opens a public proof page we
// keep the time, the website they came from (host only) and their country. Never an IP or who they are.
// The owner's own visits, link-preview robots and quick refreshes aren't counted.
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|whatsapp|telegram|discord|slack|linkedin|twitter|skype|curl|wget|python|headless|lighthouse|vercel/i;

export async function recordView(code, viewerId, appCode = "") {
  try {
    const db = adminClient();
    if (!db) return;
    const h = await headers();
    if (BOT.test(h.get("user-agent") || "")) return;
    const { data: owner } = await db.from("sports_profiles").select("user_id").eq("public_code", code).eq("is_public", true).maybeSingle();
    if (!owner || owner.user_id === viewerId) return;
    // A per-application link (?a=code, supabase/026_job_proof_links.sql): mark that application opened.
    if (/^[0-9a-f]{8}$/.test(appCode)) await markJobOpened(db, owner.user_id, appCode);
    let source = "";
    try { source = new URL(h.get("referer") || "").hostname.replace(/^www\./, ""); } catch { /* opened directly or from an email */ }
    if (/(^|\.)theassist\.vercel\.app$|ljsportmind-mvp\.vercel\.app$/.test(source)) source = "theassist";
    const country = String(h.get("x-vercel-ip-country") || "").slice(0, 2).toUpperCase();
    // A refresh, or the same visitor's next click, within 30 minutes counts once.
    const since = new Date(Date.now() - 30 * 60 * 1000).toISOString();
    const { data: recent } = await db.from("proof_views").select("id").eq("user_id", owner.user_id).eq("source", source).eq("country", country).gte("viewed_at", since).limit(1);
    if (recent?.length) return;
    await db.from("proof_views").insert({ user_id: owner.user_id, source, country });
  } catch { /* the table may not exist yet; the page must never fail because of this */ }
}

// The employer opened the link the user put in one application. A refresh within 30 minutes counts once.
async function markJobOpened(db, userId, appCode) {
  try {
    const { data: app } = await db.from("applications").select("id, opens, opened_at, last_opened_at").eq("user_id", userId).eq("link_code", appCode).maybeSingle();
    if (!app || (app.last_opened_at && Date.now() - Date.parse(app.last_opened_at) < 30 * 60 * 1000)) return;
    const now = new Date().toISOString();
    await db.from("applications").update({ opens: (app.opens || 0) + 1, opened_at: app.opened_at || now, last_opened_at: now }).eq("id", app.id);
  } catch { /* 026 not run yet */ }
}

// The owner's views: the total, and the latest 20 with when and where from (the list is Pro only).
export async function listViews(userId) {
  const db = adminClient();
  if (!db) return null;
  const [{ count, error }, { data }] = await Promise.all([
    db.from("proof_views").select("id", { count: "exact", head: true }).eq("user_id", userId),
    db.from("proof_views").select("viewed_at, source, country").eq("user_id", userId).order("viewed_at", { ascending: false }).limit(20)
  ]);
  if (error) return null; // 021_proof_views.sql not run yet
  return { total: count || 0, recent: data || [] };
}
