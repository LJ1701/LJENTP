import { adminClient } from "@/lib/supabase/admin";
import { getSubscription, periodEnd, stripeEnabled } from "@/lib/stripe";

// AI credits (5 Dec 2026; supabase/020_credits.sql). Each AI action costs credits in line with what it costs us
// in Gemini fees (lib/ai-prices.js; about $0.002 per short answer today, about $0.004 from 1 Jan 2027).
// Job search, fit checks, matching, plans and Goldie's instant (no-AI) answers are free and never use credits.
export const FREE_CREDITS = 20;   // every account, every month
export const PACK_CREDITS = 100;  // $5 one time; no monthly reset, they last until used up
export const PRO_CREDITS = 600;   // Pro, every month (5 Dec 2026, owner's price): $30 a month, no activation fee
export const PRO_PRICE_CENTS = 3000, STUDENT_PRICE_CENTS = 1200; // student price: waiting on the owner's decision
// A confirmed school email (.edu, .edu.xx, .ac.xx) gets the student price, like TeamWork U students do.
export const isStudentEmail = (user) => !!(user && !user.is_anonymous && user.email_confirmed_at && /\.(edu|edu\.[a-z]{2}|ac\.[a-z]{2})$/i.test(String(user.email || "").split("@")[1] || ""));
export const FREE_ANSWERS = FREE_CREDITS; // old name, still used in a few messages
export { CREDIT_COST, skillCost } from "./credit-costs";
export const month = () => new Date().toISOString().slice(0, 7); // e.g. "2026-11" (UTC)

// Pro that has passed its end date: ask Stripe whether the subscription renewed, and move the date on if so.
async function refreshPro(db, row) {
  if (!row?.stripe_subscription || !stripeEnabled()) return row;
  if (row.pro_until && new Date(row.pro_until) > new Date()) return row;
  try {
    const sub = await getSubscription(row.stripe_subscription);
    const end = periodEnd(sub);
    if (["active", "trialing"].includes(sub.status) && end && end !== row.pro_until) {
      await db.from("billing").update({ pro_until: end, updated_at: new Date().toISOString() }).eq("user_id", row.user_id);
      return { ...row, pro_until: end };
    }
  } catch { /* Stripe unreachable: keep what we have */ }
  return row;
}

// Everything the pages need to show: what's left, and why. ready=false means billing isn't set up yet
// (no service key or the SQL hasn't been run), in which case AI isn't metered at all.
export async function billingStatus(userId) {
  const db = adminClient();
  if (!db) return { ready: false };
  const { data, error } = await db.from("billing").select("*, programs(name, active_until)").eq("user_id", userId).maybeSingle();
  if (error) return { ready: false };
  const row = await refreshPro(db, data);
  const now = new Date();
  const pro = !!(row?.pro_until && new Date(row.pro_until) > now);
  const program = row?.program_code && row.programs && new Date(row.programs.active_until) > now
    ? { code: row.program_code, name: row.programs.name, until: row.programs.active_until } : null;
  const used = row && row.month === month() ? row.used : 0;
  return {
    ready: true,
    unlimited: !!program, // only school programs; Pro has PRO_CREDITS a month
    pro, proUntil: row?.pro_until || null, subscription: row?.stripe_subscription || null,
    program,
    freeLeft: Math.max(0, FREE_CREDITS - used),
    proLeft: pro ? Math.max(0, PRO_CREDITS - (row && row.month === month() ? row.pro_used || 0 : 0)) : 0,
    packLeft: row?.pack_credits || 0
  };
}

// Pro-only features (recruiter check, proof link views): Pro, or a school program. Before billing is set up, everyone.
export const hasPro = (s) => !s?.ready || !!(s.pro || s.unlimited);

// Credits left right now, from all sources (free this month + Pro this month + bought).
export const creditsLeft = (s) => (s.freeLeft || 0) + (s.proLeft || 0) + (s.packLeft || 0);

// Before an AI call: are there enough credits? (Cheap read; the real spend happens in spendAnswer.)
export async function canUseAi(userId, cost = 1) {
  const s = await billingStatus(userId);
  return !s.ready || s.unlimited || creditsLeft(s) >= cost;
}

// After a successful AI answer: spend its credits (atomically, in the database). Before 020_credits.sql has
// run, the old one-answer function is called once per credit instead.
export async function spendAnswer(userId, cost = 1) {
  const db = adminClient();
  if (!db) return;
  const { error } = await db.rpc("spend_ai_credits", { p_user: userId, p_month: month(), p_free: FREE_CREDITS, p_cost: cost, p_pro: PRO_CREDITS });
  if (error) for (let i = 0; i < cost; i++) await db.rpc("spend_ai_answer", { p_user: userId, p_month: month(), p_free: FREE_CREDITS });
}
