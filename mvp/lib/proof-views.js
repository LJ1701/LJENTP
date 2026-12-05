import "server-only";
import { headers } from "next/headers";
import { adminClient } from "./supabase/admin";

// Proof link views (5 Dec 2026; supabase/021_proof_views.sql). When someone opens a public proof page we
// keep the time, the website they came from (host only) and their country. Never an IP or who they are.
// The owner's own visits, link-preview robots and quick refreshes aren't counted.
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|whatsapp|telegram|discord|slack|linkedin|twitter|skype|curl|wget|python|headless|lighthouse|vercel/i;

export async function recordView(code, viewerId) {
  try {
    const db = adminClient();
    if (!db) return;
    const h = await headers();
    if (BOT.test(h.get("user-agent") || "")) return;
    const { data: owner } = await db.from("sports_profiles").select("user_id").eq("public_code", code).eq("is_public", true).maybeSingle();
    if (!owner || owner.user_id === viewerId) return;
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
