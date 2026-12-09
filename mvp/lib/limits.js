import { adminClient } from "@/lib/supabase/admin";
import { hasPro } from "@/lib/billing";

// Pro features for everyone, with limits (owner, 8 Dec 2026; supabase/025_feature_limits.sql).
// Three levels: a guest (no account) tries some features once, ever; a free account gets a few a month;
// Pro has no limit (AI features still use credits, so Pro's 600 a month is the ceiling).
// Change a number here and it changes everywhere. 0 = not available at that level.
export const LIMITS = {
  recruiter: { guest: 1, free: 2 },   // recruiter check
  interview: { guest: 1, free: 3 },   // interview practice
  proofFirst: { guest: 0, free: 2 },  // proof-first applications (confirmed references + proof link in the letter)
  reminder: { guest: 0, free: 3 },    // confirmation chaser reminders (guests still see "opened")
  tracker: { guest: 3, free: 10 },    // applications with statuses and follow-up dates (the most recent ones)
  views: { guest: 0, free: 3 }        // who opened your proof link: everyone sees the total; free sees the last 3 dates
};
const COUNTED = ["recruiter", "interview", "proofFirst", "reminder"];

export const tierOf = (user, billing) => (hasPro(billing) ? "pro" : user?.is_anonymous ? "guest" : "free");
const period = (tier) => (tier === "guest" ? "ever" : new Date().toISOString().slice(0, 7));
export const limitFor = (tier, feature) => (tier === "pro" ? Infinity : LIMITS[feature]?.[tier] || 0);

// What's left of each counted feature, for the page. Pro: Infinity everywhere.
export async function featuresLeft(userId, tier) {
  const left = Object.fromEntries(COUNTED.map((f) => [f, limitFor(tier, f)]));
  if (tier === "pro") return left;
  const db = adminClient();
  if (!db) return Object.fromEntries(COUNTED.map((f) => [f, 0]));
  const { data, error } = await db.from("feature_uses").select("feature, uses").eq("user_id", userId).eq("period", period(tier));
  if (error) return Object.fromEntries(COUNTED.map((f) => [f, 0])); // SQL not run yet: as before, Pro only
  for (const r of data || []) if (r.feature in left) left[r.feature] = Math.max(0, left[r.feature] - r.uses);
  return left;
}

// Uses one try (all or nothing, in the database). Pro always succeeds.
export async function useFeature(userId, tier, feature) {
  if (tier === "pro") return true;
  const limit = limitFor(tier, feature);
  const db = adminClient();
  if (!limit || !db) return false;
  const { data, error } = await db.rpc("use_feature", { p_user: userId, p_feature: feature, p_period: period(tier), p_limit: limit });
  return !error && data === true;
}

// The message when a limit is reached: guests are asked to save their Passport, free accounts to go Pro.
export const limitMessage = (t, tier, feature) =>
  tier === "guest"
    ? t(LIMITS[feature].guest ? "limits.guestOut" : "limits.guestNone", { n: LIMITS[feature].free })
    : t("limits.freeOut", { n: LIMITS[feature].free });
