import { adminClient } from "@/lib/supabase/admin";
import { getSubscription, periodEnd, stripeEnabled, switchToFullPrice } from "@/lib/stripe";

// AI credits (5 Dec 2026; supabase/020_credits.sql). Each AI action costs credits in line with what it costs us
// in Gemini fees (lib/ai-prices.js; about $0.002 per short answer today, about $0.004 from 1 Jan 2027).
// Job search, fit checks, matching, plans and Goldie's instant (no-AI) answers are free and never use credits.
export const FREE_CREDITS = 20;   // every saved account, every month
export const GUEST_CREDITS = 10;  // a guest (no account), every month (owner, 8 Dec 2026): saving the Passport doubles it
export const PACK_CREDITS = 15;   // $8 one time, buy as many as you like; no monthly reset, they last until used up
// (owner, 6 Dec 2026: was 100. At about 33¢ a credit vs 5¢ on Pro, anyone who needs more than a few answers is better off on Pro.)
export const PRO_CREDITS = 600;   // Pro, every month, on every Pro plan (5 Dec 2026, owner's prices)
// Pro plans (5 Dec 2026, owner's prices; no activation fee). Monthly and student renew every month; the
// 3-month search and the year are one payment each and don't renew on their own (supabase/022_pro_plans.sql).
export const PLANS = {
  pack: { cents: 800, days: null },     // $8 for 15 credits (8 Dec 2026; was $5)
  pro: { cents: 3500, days: null },      // $35 a month (8 Dec 2026; was $30)
  student: { cents: 1200, days: null },  // $12 a month while a student (studentActive), else back to $35
  quarter: { cents: 9000, days: 92 },    // $90 for a 3-month search
  year: { cents: 33000, days: 366 }      // $330 for a year
};
export const STUDENT_YEAR_DAYS = 365;

// Credit packs count toward Pro (owner, 6 Dec 2026): what someone spent on packs in the last 30 days, since
// their last Pro payment, comes off their next Pro payment. At least $8 (one pack) is always charged.
export async function packSpend(userId) {
  const db = adminClient();
  if (!db || !userId) return 0;
  const since = new Date(Date.now() - 30 * 86400000).toISOString();
  const { data } = await db.from("payments").select("kind").eq("user_id", userId).gte("created_at", since).order("created_at", { ascending: false });
  let packs = 0;
  for (const p of data || []) { if (p.kind !== "pack") break; packs++; }
  return packs * PLANS.pack.cents;
}
export const packDiscount = (spent, kind) => Math.max(0, Math.min(spent, (PLANS[kind]?.cents || 0) - PLANS.pack.cents));
// A school email (.edu, .edu.xx, .ac.xx) on the account.
export const isStudentEmail = (user) => !!(user && !user.is_anonymous && user.email_confirmed_at && /\.(edu|edu\.[a-z]{2}|ac\.[a-z]{2})$/i.test(String(user.email || "").split("@")[1] || ""));
// "Active" student: the school email was proven in the last year (confirmed at sign-up, or the yearly
// student check). Once that lapses, the student price goes back to $35 at the next renewal.
export function studentActive(user, row) {
  if (!isStudentEmail(user)) return false;
  const last = Math.max(Date.parse(user.email_confirmed_at || 0) || 0, Date.parse(row?.student_verified_at || 0) || 0);
  return Date.now() - last < STUDENT_YEAR_DAYS * 86400000;
}
export const studentUntil = (user, row) => {
  const last = Math.max(Date.parse(user?.email_confirmed_at || 0) || 0, Date.parse(row?.student_verified_at || 0) || 0);
  return last ? new Date(last + STUDENT_YEAR_DAYS * 86400000).toISOString() : null;
};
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
      const patch = { pro_until: end, updated_at: new Date().toISOString() };
      // Student price: no longer an active student → the next month onwards is the full $35.
      if (row.plan === "student") {
        const { data } = await db.auth.admin.getUserById(row.user_id);
        if (!studentActive(data?.user, row)) { await switchToFullPrice(row.stripe_subscription); patch.plan = "monthly"; }
      }
      await db.from("billing").update(patch).eq("user_id", row.user_id);
      return { ...row, ...patch };
    }
  } catch { /* Stripe unreachable: keep what we have */ }
  return row;
}

// Everything the pages need to show: what's left, and why. ready=false means billing isn't set up yet
// (no service key or the SQL hasn't been run), in which case AI isn't metered at all.
// Guests (anonymous Supabase users) get GUEST_CREDITS instead of FREE_CREDITS.
async function freeCredits(db, userId) {
  try {
    const { data } = await db.auth.admin.getUserById(userId);
    return data?.user?.is_anonymous ? GUEST_CREDITS : FREE_CREDITS;
  } catch { return FREE_CREDITS; }
}

export async function billingStatus(userId) {
  const db = adminClient();
  if (!db) return { ready: false };
  const free = await freeCredits(db, userId);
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
    pro, proUntil: row?.pro_until || null, subscription: row?.stripe_subscription || null, plan: row?.plan || "", studentVerifiedAt: row?.student_verified_at || null,
    program,
    free,
    freeLeft: Math.max(0, free - used),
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
  const free = await freeCredits(db, userId);
  const { error } = await db.rpc("spend_ai_credits", { p_user: userId, p_month: month(), p_free: free, p_cost: cost, p_pro: PRO_CREDITS });
  if (error) for (let i = 0; i < cost; i++) await db.rpc("spend_ai_answer", { p_user: userId, p_month: month(), p_free: free });
}
