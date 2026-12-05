"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { adminClient } from "@/lib/supabase/admin";
import { getT } from "@/lib/i18n-server";
import { skillFeedback } from "@/lib/gemini";
import { canUseAi, spendAnswer } from "@/lib/billing";
import { skillCost } from "@/lib/credit-costs";
import { ASSESSMENT_BY_ID, MAX_ATTEMPTS, MAX_SUBMITS_PER_DAY, GRACE_SECONDS, MAX_ANSWER_CHARS } from "@/lib/assessments";

// "Prove a skill" (supabase/017_assessments.sql). The server owns the clock: it stores the start time when the
// candidate presses Start and works out the time taken when they submit, so the browser can't fake either.
// Rows are written with the service key after checking who the user is; users can only read their own rows.

async function who() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/");
  return user;
}
const isId = (v) => /^[0-9a-f-]{36}$/i.test(String(v || ""));

// Starts a task, or returns the attempt already running (so restarting can't reset the clock).
export async function startTask(taskId) {
  const user = await who();
  const { t } = await getT();
  const task = ASSESSMENT_BY_ID[String(taskId || "")];
  if (!task) return { error: t("prove.error") };
  const db = adminClient();
  if (!db) return { error: t("prove.notReady") };
  const { data: rows, error } = await db.from("assessment_attempts").select("id, attempt, started_at, submitted_at")
    .eq("user_id", user.id).eq("task_id", task.id).order("attempt", { ascending: true });
  if (error) return { error: t("prove.notReady") }; // 017_assessments.sql not run yet
  const open = rows.find((r) => !r.submitted_at);
  if (open) return { ok: true, id: open.id, startedAt: open.started_at, attempt: open.attempt };
  if (rows.length >= MAX_ATTEMPTS) return { error: t("prove.noAttempts", { n: MAX_ATTEMPTS }) };
  const { data: row, error: insertError } = await db.from("assessment_attempts")
    .insert({ user_id: user.id, task_id: task.id, attempt: rows.length + 1, limit_minutes: task.minutes })
    .select("id, attempt, started_at").single();
  if (insertError) return { error: t("prove.error") };
  revalidatePath("/profile");
  return { ok: true, id: row.id, startedAt: row.started_at, attempt: row.attempt };
}

// Saves the answer, works out the time taken, and asks Goldie for private feedback against the rubric.
export async function submitTask(attemptId, answer, pastes) {
  const user = await who();
  const { t, lang } = await getT();
  if (!isId(attemptId)) return { error: t("prove.error") };
  const text = String(answer || "").trim().slice(0, MAX_ANSWER_CHARS);
  if (text.length < 40) return { error: t("prove.tooShort") };
  const db = adminClient();
  if (!db) return { error: t("prove.notReady") };
  const { data: row } = await db.from("assessment_attempts").select("id, task_id, started_at, submitted_at, limit_minutes")
    .eq("id", attemptId).eq("user_id", user.id).maybeSingle();
  if (!row || row.submitted_at) return { error: t("prove.error") };
  const task = ASSESSMENT_BY_ID[row.task_id];
  if (!task) return { error: t("prove.error") };
  const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const { count } = await db.from("assessment_attempts").select("id", { count: "exact", head: true })
    .eq("user_id", user.id).gte("submitted_at", since);
  if ((count || 0) >= MAX_SUBMITS_PER_DAY) return { error: t("prove.dayLimit", { n: MAX_SUBMITS_PER_DAY }) };
  const now = new Date();
  const seconds = Math.max(0, Math.round((now - new Date(row.started_at)) / 1000));
  const overTime = seconds > row.limit_minutes * 60 + GRACE_SECONDS;
  // Feedback uses AI credits (2 Entry, 3 Experienced, 5 Executive). Out of credits: the timed answer is still
  // saved (it's their proof); only the feedback is skipped, and they're told why.
  const cost = skillCost(task.level);
  const feedback = (await canUseAi(user.id, cost)) ? await skillFeedback(task, text, lang) : { error: "noCredits" };
  if (!feedback.error) await spendAnswer(user.id, cost);
  const { error } = await db.from("assessment_attempts").update({
    submitted_at: now.toISOString(), seconds, over_time: overTime, answer: text,
    pastes: Math.max(0, Math.min(1000, Number(pastes) || 0)),
    feedback: feedback.error ? null : feedback
  }).eq("id", row.id).eq("user_id", user.id);
  if (error) return { error: t("prove.error") };
  revalidatePath("/profile");
  return { ok: true, seconds, overTime, feedback: feedback.error ? null : feedback, feedbackError: feedback.error === "noCredits" ? t("billing.noCreditsFeedback", { n: cost }) : feedback.error ? t(`ai.${feedback.error}`) : "", upgrade: feedback.error === "noCredits" };
}

// Shows or hides a finished attempt on the public proof page.
export async function setTaskPublic(attemptId, on) {
  const user = await who();
  const { t } = await getT();
  if (!isId(attemptId)) return { error: t("prove.error") };
  const db = adminClient();
  if (!db) return { error: t("prove.notReady") };
  const { error } = await db.from("assessment_attempts").update({ is_public: !!on })
    .eq("id", attemptId).eq("user_id", user.id).not("submitted_at", "is", null);
  if (error) return { error: t("prove.error") };
  revalidatePath("/profile");
  return { ok: true };
}
