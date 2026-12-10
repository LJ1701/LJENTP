"use server";
import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SKILLS, INTERESTS, SPORTS, CAREER_PATHS, buildPlanSteps, topMatches, label, gapStepIn, pathName } from "@/lib/careers";
import { effectiveProfile } from "@/lib/detect";
import { honestBullets, coachReply, tailorApplication, recruiterRead, interviewFeedback, proofReview } from "@/lib/gemini";
import { reviewItems } from "@/lib/proof-review";
import { pickRecruiter } from "@/lib/recruiter";
import { searchJobs, searchLinks, jobsEnabled, postingText } from "@/lib/jobs";
import { fitCheck } from "@/lib/fit";
import { quickIntent, parseJobs } from "@/lib/intent";
import { cleanTurns, turnsProblem, MAX_TURNS } from "@/lib/coach-context";
import { pickSections, fetchSources, buildSources, creditsText } from "@/lib/coach-sources";
import { resumeFileText } from "@/lib/resume-file";
import { canUseAi, spendAnswer, FREE_ANSWERS, GUEST_CREDITS, billingStatus } from "@/lib/billing";
import { readJobLink } from "@/lib/job-link";
import { APP_COLS, JOB_LINK_COLS } from "@/lib/app-cols";
import { tierOf, useFeature, limitMessage, limitFor, featuresLeft } from "@/lib/limits";
import { CREDIT_COST } from "@/lib/credit-costs";
import { getT, getCountry, dictFor } from "@/lib/i18n-server";
import { adzunaFor, countryName, isCountry } from "@/lib/countries";
import { cookies } from "next/headers";
import { applyReferral, REF_COOKIE } from "@/lib/referrals";
import { adminClient } from "@/lib/supabase/admin";
import { pageContains, pageHasName, pageMeta, isFullName, isSelfHost, hostOf } from "@/lib/trust";
import { cleanLink, linkKey, linkName, workTags } from "@/lib/work-tags";
import { ISSUER_KEYS } from "@/lib/credentials";
import { LEVELS } from "@/lib/assessments";

// Server actions: they run on the server as the signed-in user, so row level security applies.
async function currentUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/");
  return { supabase, user };
}

const clean = (v, max) => String(v || "").trim().slice(0, max);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Language and country for this request: t() for words, plus a writer for search labels
// ("Marketing internships in Spain", "Prácticas de marketing en España").
async function context() {
  const [{ t, lang, dict }, country] = await Promise.all([getT(), getCountry()]);
  const place = country === "ANY" ? "" : countryName(country, lang);
  const summarize = ({ kw, intern, location }) => {
    const what = kw ? t(intern ? "search.sumInterns" : "search.sumJobs", { kw }) : t(intern ? "search.sportsInterns" : "search.sportsJobs");
    const where = location ? t("search.near", { place: location }) : place ? t("search.inCountry", { country: place }) : t("search.everywhere");
    return `${cap(what)} ${where}`;
  };
  return { t, lang, dict, country, place, summarize };
}

// The Passport is split into tabs: the Profile tab sends the "about you" fields, the Proof tab sends only
// the achievements. Only the fields a form actually sent are saved, so one tab never blanks the other.
export async function saveProfile(formData) {
  const { supabase, user } = await currentUser();
  const tab = formData.get("tab") === "portfolio" ? "portfolio" : "profile";
  const row = { user_id: user.id, updated_at: new Date().toISOString() };
  if (formData.has("full_name")) {
    const sport = clean(formData.get("sport"), 40);
    Object.assign(row, {
      full_name: clean(formData.get("full_name"), 100),
      location: clean(formData.get("location"), 100),
      role: clean(formData.get("role"), 40),
      sport: SPORTS.includes(sport) ? sport : "",
      skills: formData.getAll("skills").filter((s) => SKILLS[s]),
      interests: formData.getAll("interests").filter((s) => INTERESTS[s]),
      goal: clean(formData.get("goal"), 200)
    });
    // Self-stated countries (sent by the Profile form only). Saved once supabase/008_work_countries.sql has run.
    const list = (k) => [...new Set(formData.getAll(k).map(String).filter((c) => /^[A-Z]{2}$/.test(c) && isCountry(c)))].slice(0, 10);
    row.work_countries = list("work_countries");
    row.target_countries = list("target_countries");
    // Career level (needs supabase/018_levels.sql). Only sent by the Profile form.
    if (formData.has("career_level")) {
      const level = String(formData.get("career_level") || "");
      row.career_level = LEVELS.includes(level) ? level : "";
    }
  }
  if (formData.has("achievements")) row.achievements = clean(formData.get("achievements"), 4000);
  let { error } = await supabase.from("sports_profiles").upsert(row);
  // Before 018_levels.sql runs, the column doesn't exist: save everything else instead of failing.
  if (error && "career_level" in row && /career_level/.test(error.message || "")) {
    delete row.career_level;
    ({ error } = await supabase.from("sports_profiles").upsert(row));
  }
  if (error) redirect(`/profile?tab=profile&error=${encodeURIComponent((await getT()).t("profile.saveError"))}`);
  const fromResume = await addResumeLinks(supabase, user, formData.get("resume_links"));
  // Invited by a friend? Once this Passport has an achievement, both get their bonus answers (once only).
  const jar = await cookies();
  const ref = jar.get(REF_COOKIE)?.value;
  let invited = false;
  if (ref && clean(formData.get("achievements"), 4000)) {
    invited = await applyReferral(user.id, ref);
    jar.delete(REF_COOKIE);
  }
  revalidatePath("/profile");
  // Saving "about you" moves on to the Portfolio, where achievements and their files/links live.
  // The main form leads on to Path (careers you fit); saving achievements stays on the same tab.
  redirect(tab === "portfolio"
    ? `/profile?tab=profile&saved=portfolio${invited ? "&invited=1" : ""}#achievements-card`
    : `/profile?tab=prove&saved=profile${fromResume ? `&links=${fromResume}` : ""}${invited ? "&invited=1" : ""}`);
}

// Work links found in an uploaded or pasted resume (resume-fill.js) become Prove → Evidence links when the
// Profile form is saved: never a link that's already there, at most 10 at a time, within the 40-item limit.
// Each page's own title and description are read (lib/trust.js pageMeta) so the link has a real name and can be
// matched to a career path. Returns how many were added.
async function addResumeLinks(supabase, user, raw) {
  let list = [];
  try { list = JSON.parse(String(raw || "[]")); } catch { return 0; }
  if (!Array.isArray(list)) return 0;
  const urls = [...new Set(list.slice(0, 10).map(cleanLink).filter(Boolean))];
  if (!urls.length) return 0;
  const { data: rows, error } = await supabase.from("portfolio_items").select("url").eq("user_id", user.id);
  if (error) return 0;
  const have = new Set((rows || []).map((r) => linkKey(r.url)).filter(Boolean));
  const fresh = urls.filter((u) => !have.has(linkKey(u))).slice(0, Math.max(0, MAX_ITEMS - (rows || []).length));
  if (!fresh.length) return 0;
  const metas = await Promise.all(fresh.map((u) => pageMeta(u).catch(() => ({ title: "", description: "" }))));
  const items = fresh.map((url, i) => ({
    user_id: user.id, kind: "link", url,
    title: (metas[i].title || linkName(url)).slice(0, 120),
    description: metas[i].description.slice(0, 200),
    achievement: ""
  }));
  const { error: insertError } = await supabase.from("portfolio_items").insert(items);
  if (insertError) return 0;
  revalidatePath("/profile");
  return items.length;
}

// Portfolio: files, links and references the user adds themselves. No one signs them off; the public
// page says "added by". Files go straight from the browser to Supabase Storage (portfolio/<user id>/...),
// then this saves the row. Returns { ok } or { error } for the form to show.
const PORTFOLIO_KINDS = ["file", "link", "reference", "credential"];
const MAX_ITEMS = 40;
const MAX_FILES = 20;
const FILE_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp", "image/gif", "video/mp4", "video/quicktime", "video/webm"];

export async function addPortfolioItem(input) {
  const { supabase, user } = await currentUser();
  const { t } = await getT();
  const v = (k, max) => clean(input && input[k], max);
  const kind = v("kind", 20);
  if (!PORTFOLIO_KINDS.includes(kind)) return { error: t("evidence.saveError") };
  const item = { user_id: user.id, kind, title: v("title", 120), description: v("description", 200), achievement: v("achievement", 200) };
  if (kind === "file") {
    const path = v("file_path", 300);
    if (!path.startsWith(`${user.id}/`) || path.includes("..")) return { error: t("evidence.needFile") };
    const type = v("file_type", 80);
    if (!FILE_TYPES.includes(type)) return { error: t("evidence.fileType") };
    Object.assign(item, { file_path: path, file_name: v("file_name", 160), file_type: type, file_size: Math.max(0, Math.min(Number(input.file_size) || 0, 10485760)) });
    if (!item.title) item.title = item.file_name.replace(/\.[a-z0-9]+$/i, "").slice(0, 120);
  } else if (kind === "link") {
    let url = v("url", 300);
    if (url && !/^https?:\/\//i.test(url)) url = `https://${url}`;
    try { if (!new URL(url).hostname.includes(".")) url = ""; } catch { url = ""; }
    if (!url) return { error: t("evidence.badLink") };
    item.url = url;
  } else if (kind === "credential") {
    // supabase/016_credentials.sql. The name goes in title; for "other" the issuer's name goes in ref_org.
    const cred_issuer = v("cred_issuer", 10);
    if (!ISSUER_KEYS.includes(cred_issuer)) return { error: t("evidence.needIssuer") };
    if (!item.title) return { error: t("evidence.needCred") };
    const ref_org = cred_issuer === "other" ? v("ref_org", 100) : "";
    if (cred_issuer === "other" && !ref_org) return { error: t("evidence.needIssuer") };
    let url = v("url", 300);
    if (url) {
      if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
      try { if (!new URL(url).hostname.includes(".")) return { error: t("evidence.badLink") }; } catch { return { error: t("evidence.badLink") }; }
    }
    Object.assign(item, { cred_issuer, cred_id: v("cred_id", 40), ref_org, url });
    // Optional certificate file (PDF or photo), uploaded to the owner's own folder like portfolio files.
    const path = v("file_path", 300);
    if (path) {
      const type = v("file_type", 80);
      if (!path.startsWith(`${user.id}/`) || path.includes("..") || !FILE_TYPES.includes(type) || type.startsWith("video/")) return { error: t("evidence.fileType") };
      Object.assign(item, { file_path: path, file_name: v("file_name", 160), file_type: type, file_size: Math.max(0, Math.min(Number(input.file_size) || 0, 10485760)) });
    }
  } else {
    const ref_name = v("ref_name", 100);
    if (!ref_name) return { error: t("evidence.needName") };
    Object.assign(item, { ref_name, ref_role: v("ref_role", 100), ref_org: v("ref_org", 100), ref_relation: v("ref_relation", 100), ref_contact: v("ref_contact", 120), show_contact: !!input.show_contact });
  }
  const { data: rows, error: readError } = await supabase.from("portfolio_items").select("kind").eq("user_id", user.id);
  if (readError) return { error: t("evidence.notReady") };
  if (rows.length >= MAX_ITEMS) return { error: t("evidence.full", { n: MAX_ITEMS }) };
  if (kind === "file" && rows.filter((r) => r.kind === "file").length >= MAX_FILES) return { error: t("evidence.filesFull", { n: MAX_FILES }) };
  const { error } = await supabase.from("portfolio_items").insert(item);
  if (error) {
    if (item.file_path) await supabase.storage.from("portfolio").remove([item.file_path]);
    return { error: t("evidence.saveError") };
  }
  revalidatePath("/profile");
  return { ok: true };
}

// Removes one portfolio item, and its file if it has one.
export async function deletePortfolioItem(formData) {
  const { supabase, user } = await currentUser();
  const id = String(formData.get("id") || "");
  if (/^[0-9a-f-]{36}$/i.test(id)) {
    const { data: item } = await supabase.from("portfolio_items").select("file_path").eq("id", id).eq("user_id", user.id).maybeSingle();
    if (item) {
      await supabase.from("portfolio_items").delete().eq("id", id).eq("user_id", user.id);
      if (item.file_path) await supabase.storage.from("portfolio").remove([item.file_path]);
    }
  }
  revalidatePath("/profile");
  redirect("/profile?tab=prove");
}

export async function setTarget(formData) {
  const { supabase, user } = await currentUser();
  const idx = Number(formData.get("role_idx"));
  if (!Number.isInteger(idx) || idx < 0 || idx > 7) return;
  const [{ data: profile }, { data: items }] = await Promise.all([
    supabase.from("sports_profiles").select("skills, interests, achievements").eq("user_id", user.id).maybeSingle(),
    supabase.from("portfolio_items").select("kind, title, description, achievement, file_name, url").eq("user_id", user.id)
  ]);
  // Skills found in achievements or in their work count as "have", so the plan doesn't ask for them again.
  await supabase.from("plans").upsert({ user_id: user.id, role_idx: idx, steps: buildPlanSteps(idx, effectiveProfile(profile, workTags(items || [])), dictFor("en")), updated_at: new Date().toISOString() });
  revalidatePath("/profile");
  redirect("/profile?tab=path&saved=target");
}

// Uploaded resume file (PDF, Word or text) to plain text for the resume filler. Nothing is saved here:
// the text goes back to the page, where the user checks the filled-in Passport before saving.
export async function readResumeFile(formData) {
  const { user } = await currentUser();
  const { t } = await getT();
  const file = formData.get("file");
  // Word and text files are read without AI (free). A PDF or photo read by the AI counts as one AI answer.
  const usesAi = /\.(pdf|jpe?g|png|webp|heic|heif)$/i.test(String(file?.name || "")) || /^(image\/|application\/pdf)/.test(String(file?.type || ""));
  if (usesAi && !(await canUseAi(user.id))) return { error: t("upload.outOfAnswers"), upgrade: true };
  const res = await resumeFileText(file);
  if (res.via === "ai") await spendAnswer(user.id);
  return res.error ? { error: t(`upload.${res.error}`) } : res;
}

// AI resume bullets from the user's SAVED achievements (read on the server, sent to Gemini on the server).
export async function writeBullets() {
  const { supabase, user } = await currentUser();
  const { data: profile } = await supabase.from("sports_profiles").select("achievements").eq("user_id", user.id).maybeSingle();
  const { t, lang } = await getT();
  if (!(await canUseAi(user.id))) return { error: t("billing.outOfAnswers", { n: user.is_anonymous ? GUEST_CREDITS : FREE_ANSWERS }), upgrade: true };
  const res = await honestBullets(profile && profile.achievements, lang);
  if (res.error) return { error: t(`ai.${res.error}`) };
  await spendAnswer(user.id);
  return res;
}

// Career Coach: the profile, matches and plan are read here from the database (never sent by the browser),
// so the coach only ever knows this user's own saved data. Limits (lib/coach-context.js) keep one visitor
// from using up the free quota.
export async function askCoach(history, mode) {
  const { supabase, user } = await currentUser();
  const ctx = await context();
  const { t } = ctx;
  const turns = cleanTurns(history);
  const problem = turnsProblem(turns);
  if (problem) return { error: problem === "limit" ? t("coach.limit", { n: MAX_TURNS }) : t("coach.typeFirst") };

  // Grounding (lib/coach-sources.js): only the sections this question needs, read with the user's own login,
  // so the database only ever returns this user's rows. The last two user messages decide (for follow-ups).
  const asked = turns.filter((m) => m.role === "user").slice(-2).map((m) => m.text).join(" ");
  const sections = mode === "interview" ? [] : pickSections(asked);
  const rows = await fetchSources(supabase, user.id, sections);
  const { profile, plan } = rows;
  // No Passport yet (a new guest): Goldie can still answer and help them fill in step 1.
  const p = profile || {};
  const credits = sections.includes("credits") ? creditsText(await billingStatus(user.id)) : "";
  const { sources, contextText, achievements, target } = buildSources({ ...rows, place: ctx.place, credits });
  if (mode === "interview" && !target) return { error: t("coach.needsTarget") };

  // Simple requests (find jobs or internships, go to a step, take the tour) are answered by rules, with no AI call.
  // Questions about their own records (applications, references, tasks, credits) always go to the grounded
  // answer, even if they contain words like "jobs" that the instant rules would treat as a job search.
  if (mode !== "interview" && !pickSections(turns[turns.length - 1].text).length) {
    const quick = quickIntent(turns[turns.length - 1].text, p.location, ctx.summarize);
    if (quick) return quickAnswer(quick, profile, plan, ctx);
  }

  // Real questions use the AI, which counts against the monthly allowance (instant answers above don't).
  if (!(await canUseAi(user.id))) return { error: t("billing.outOfAnswers", { n: user.is_anonymous ? GUEST_CREDITS : FREE_ANSWERS }), upgrade: true };
  const res = await coachReply({ profileText: "SOURCES (this user's own records; cite them by id):\n" + contextText, achievements, contextText, sources }, turns, mode === "interview" ? "interview" : "ask", ctx.lang);
  // AI busy, slow or out of free answers: the chat offers the things that work without it.
  if (res.error) return { error: t(`ai.${res.error}`), offline: true };
  await spendAnswer(user.id);
  // Asked for jobs or internships: Goldie's reply already says what to search, so the real postings are
  // fetched right here and shown in the chat (no second AI call).
  if (res.action === "search_jobs") {
    const intern = /intern/i.test(res.jobKeywords);
    const kw = res.jobKeywords.replace(/\bintern(ship)?s?\b/gi, "").trim();
    const q = { keywords: res.jobKeywords, location: res.jobLocation, kw, intern };
    res.jobs = await jobResults({ ...q, summary: res.actionQuery || ctx.summarize(q) }, profile, ctx);
  }
  return res;
}

// An instant answer in the same shape as an AI reply, marked "instant" so the chat can say no AI was used.
async function quickAnswer(quick, profile, plan, ctx) {
  const { t } = ctx;
  const base = { evidence: [], droppedEvidence: 0, unverified: [], nextStep: "", suggestRole: -1, instant: true, action: quick.action, actionQuery: "" };
  if (quick.action === "start_tour") {
    return { ...base, reply: t("coach.tourReply"), followUps: [t("coach.fuInterns"), t("coach.fuAnywhere")] };
  }
  if (quick.action !== "search_jobs") {
    return { ...base, reply: t("coach.hereIs", { label: t(`coach.sections.${quick.action}`) }), followUps: [plan ? t("coach.fuFirst") : t("coach.fuTarget"), t("coach.fuInterns")] };
  }
  const q = quick.query;
  const jobs = await jobResults(q, profile, ctx);
  const found = jobs.jobs && jobs.jobs.length;
  const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
  return {
    ...base,
    actionQuery: q.summary,
    reply: !found ? t("coach.searchFail")
      : jobs.query.summary !== q.summary ? t("coach.nothingFor", { q: lower(q.summary) })
      : t("coach.hereOpen", { q: lower(q.summary) }),
    jobs,
    followUps: [found ? t("coach.fuWhichFits") : t("coach.fuAnywhere"), q.intern ? t("coach.fuFullTime") : t("coach.fuInterns"), plan ? t("coach.fuPlan") : t("coach.fuMatches")]
  };
}

// Switches the public proof link on or off. The first time it goes on, a random 10-character code is made.
export async function setPublic(formData) {
  const { supabase, user } = await currentUser();
  const on = formData.get("on") === "1";
  // Everyone can publish, guests included (owner, 8 Dec 2026; it needed a confirmed email before). The page
  // shows whether the owner's email is confirmed, so a viewer can still tell a saved account from a guest.
  const { data: profile } = await supabase.from("sports_profiles").select("public_code").eq("user_id", user.id).maybeSingle();
  if (!profile) redirect(`/profile?error=${encodeURIComponent((await getT()).t("profile.proofFirst"))}`);
  const update = { is_public: on };
  if (on && !profile.public_code) update.public_code = randomBytes(5).toString("hex"); // 10 lowercase hex characters
  const { error } = await supabase.from("sports_profiles").update(update).eq("user_id", user.id);
  if (error) redirect(`/profile?tab=share&error=${encodeURIComponent((await getT()).t("profile.linkError"))}`);
  revalidatePath("/profile");
  redirect("/profile?tab=share");
}

// "I applied" on a job (Jobs tab): ticks the plan's "Apply to one opening" step, which is also what gives the
// Jobs step its tick. Only the user says they applied; opening a job's link alone never ticks anything.
export async function markApplied(job) {
  const { supabase, user } = await currentUser();
  // Application tracker (022_pro_plans.sql): "I applied" on a job card also adds it to the tracker.
  if (job && clean(job.title, 200)) {
    await supabase.from("applications").insert({ user_id: user.id, title: clean(job.title, 200), company: clean(job.company, 120), url: /^https?:\/\//.test(String(job.url || "")) ? clean(job.url, 500) : "", follow_up_on: plusDays(7) });
  }
  const { data: plan } = await supabase.from("plans").select("steps").eq("user_id", user.id).maybeSingle();
  if (!plan) return { error: (await getT()).t("tabs.needTarget") };
  if (!plan.steps.some((s) => s.kind === "apply" && !s.done)) return { ok: true };
  const steps = plan.steps.map((s) => (s.kind === "apply" ? { ...s, done: true } : s));
  const { error } = await supabase.from("plans").update({ steps, updated_at: new Date().toISOString() }).eq("user_id", user.id);
  if (error) return { error: (await getT()).t("plan.saveError") };
  revalidatePath("/profile");
  return { ok: true };
}

// Ticks a plan step. A note about what they did is saved as a new achievement line, so the plan builds proof.
export async function completeStep(i, note) {
  const { supabase, user } = await currentUser();
  const { data: plan } = await supabase.from("plans").select("steps").eq("user_id", user.id).maybeSingle();
  if (!plan || !plan.steps[i]) return { error: (await getT()).t("plan.notFound") };
  const steps = plan.steps.map((s, n) => (n === i ? { ...s, done: true } : s));
  const { error } = await supabase.from("plans").update({ steps, updated_at: new Date().toISOString() }).eq("user_id", user.id);
  if (error) return { error: (await getT()).t("plan.saveError") };
  const added = await appendAchievement(supabase, user, note);
  revalidatePath("/profile");
  return { ok: true, added };
}

// Adds one line to the saved achievements (skipped if it's already there or the box is full). True if added.
async function appendAchievement(supabase, user, note) {
  const line = clean(note, 200).replace(/\s+/g, " ");
  if (!line) return false;
  const { data: profile } = await supabase.from("sports_profiles").select("achievements").eq("user_id", user.id).maybeSingle();
  const current = String((profile && profile.achievements) || "").trim();
  const exists = current.split("\n").some((l) => l.trim().toLowerCase() === line.toLowerCase());
  if (!profile || exists || (current + "\n" + line).length > 4000) return false;
  const { error } = await supabase.from("sports_profiles").update({ achievements: current ? `${current}\n${line}` : line, updated_at: new Date().toISOString() }).eq("user_id", user.id);
  return !error;
}

// Proof builder: saves the line Goldie helped write. No Passport yet → the line only goes into the form.
export async function addProof(line) {
  const { supabase, user } = await currentUser();
  const added = await appendAchievement(supabase, user, line);
  if (added) revalidatePath("/profile");
  return { added };
}

// "New since you left": postings for the user's target (or best match) published after their last visit,
// and how many of those they already have proof for. Rules and open job data only, no AI.
export async function newSince(since) {
  const { supabase, user } = await currentUser();
  const after = new Date(since);
  if (Number.isNaN(after.getTime())) return { count: 0 };
  const [{ data: profile }, { data: plan }] = await Promise.all([
    supabase.from("sports_profiles").select("*").eq("user_id", user.id).maybeSingle(),
    supabase.from("plans").select("role_idx").eq("user_id", user.id).maybeSingle()
  ]);
  if (!profile) return { count: 0 };
  const { dict, country } = await context();
  const idx = plan ? plan.role_idx : (topMatches(effectiveProfile(profile))[0] || {}).idx;
  const word = idx === undefined ? "" : CAREER_PATHS[idx].search;
  const res = await searchJobs({ keywords: word, location: "", country });
  if (res.error) return { count: 0 };
  const fresh = res.jobs.filter((j) => j.created && new Date(j.created) > after);
  const withProof = fresh.filter((j) => fitCheck(`${j.title}. ${j.team || ""}. ${j.snippet}`, profile).proven > 0).length;
  // query: what "Show me" searches for (the role's job-title word, which the search rules understand in any language).
  return { count: fresh.length, withProof, query: `${word || "sports"} jobs`, role: idx === undefined ? "" : pathName(dict, idx) };
}

export async function undoStep(i) {
  const { supabase, user } = await currentUser();
  const { data: plan } = await supabase.from("plans").select("steps").eq("user_id", user.id).maybeSingle();
  if (!plan || !plan.steps[i]) return { error: (await getT()).t("plan.notFound") };
  const steps = plan.steps.map((s, n) => (n === i ? { ...s, done: false } : s));
  await supabase.from("plans").update({ steps, updated_at: new Date().toISOString() }).eq("user_id", user.id);
  revalidatePath("/profile");
  return { ok: true };
}

// Job search: plain rules read the request, Adzuna and sports employers' career boards supply the real postings,
// and each posting gets a fit check against the user's own saved evidence.
// boardsOnly: set when Adzuna doesn't cover the country, so the page can say where postings come from.
async function jobResults(q, profile, ctx) {
  const { t, country, place } = ctx;
  const links = searchLinks(q.keywords, q.location, country, place);
  const boardsOnly = country !== "ANY" && !adzunaFor(country).length ? place : "";
  let res = await searchJobs({ ...q, country });
  // Nothing for the exact words ("video internships")? Widen to every sports internship (or job) in the same
  // country, and say so, rather than coming back empty.
  const wide = q.intern ? "internship" : "";
  if ((res.error || !res.jobs.length) && (q.keywords !== wide || q.location)) {
    const wider = await searchJobs({ keywords: wide, location: "", country });
    if (!wider.error && wider.jobs.length) {
      res = wider;
      const where = place ? t("search.inCountry", { country: place }) : t("search.everywhere");
      q = { ...q, summary: t(wide ? "search.noExactInterns" : "search.noExactJobs", { q: q.summary, where }) };
    }
  }
  if (res.error) return { query: q, links, error: res.error, enabled: jobsEnabled(), boardsOnly };
  const jobs = res.jobs.map((j) => ({ ...j, fit: fitCheck(`${j.title}. ${j.team || ""}. ${j.snippet}`, profile) }));
  return { query: q, links, jobs, total: res.total, boardsOnly };
}

export async function findJobs(text) {
  const { supabase, user } = await currentUser();
  const request = String(text || "").trim().slice(0, 200) || "sports jobs";
  const { data: profile } = await supabase.from("sports_profiles").select("*").eq("user_id", user.id).maybeSingle();
  const ctx = await context();
  // Read with plain rules (no AI call), so searching works even when the AI is busy.
  return jobResults(parseJobs(request, profile && profile.location, ctx.summarize), profile, ctx);
}

// Fit check for a pasted job posting.
export async function checkFit(text) {
  const { supabase, user } = await currentUser();
  const posting = String(text || "").trim().slice(0, 8000);
  const { t } = await getT();
  if (posting.length < 40) return { error: t("jobs.pasteShort") };
  const { data: profile } = await supabase.from("sports_profiles").select("*").eq("user_id", user.id).maybeSingle();
  if (!profile) return { error: t("jobs.passportFirst") };
  const fit = fitCheck(posting, profile);
  if (!fit.total) return { error: t("jobs.noSkillsPasted") };
  return { fit };
}

// One job as the AI sees it: a posting from the search (its full text fetched) or a pasted one.
async function jobTarget(job, pasted) {
  const s = (v, n) => String(v || "").trim().slice(0, n);
  return pasted
    ? { title: s(pasted, 120).split("\n")[0], company: "", location: "", text: s(pasted, 8000) }
    : { title: s(job && job.title, 200), company: s(job && job.company, 120), location: s(job && job.location, 120), text: await postingText({ id: s(job && job.id, 60), company: s(job && job.company, 120), snippet: s(job && job.snippet, 2000) }) };
}

// Tailored resume bullets and cover letter for one job: a posting from the search (job) or a pasted one
// (pasted text). Written by AI only from the user's saved achievements; counts as one AI answer.
export async function tailorApplicationFor(job, pasted) {
  const { supabase, user } = await currentUser();
  const { t } = await getT();
  const { data: profile } = await supabase.from("sports_profiles").select("skills, interests, goal, achievements").eq("user_id", user.id).maybeSingle();
  if (!profile) return { error: t("jobs.passportFirst") };
  if (!String(profile.achievements || "").trim()) return { error: t("ai.empty") };
  if (!(await canUseAi(user.id, CREDIT_COST.tailor_application))) return { error: t("billing.notEnough", { n: CREDIT_COST.tailor_application }), upgrade: true };
  const target = await jobTarget(job, pasted);
  if (!target.title) return { error: t("jobs.pasteShort") };
  const eff = effectiveProfile(profile);
  // Proof-first application: confirmed references and the proof link go into the letter. Pro every time; a free
  // account 2 a month (lib/limits.js), counted only when there is something to cite; guests save first.
  let confirmed = [], proofUrl = "";
  const tier = tierOf(user, await billingStatus(user.id));
  if (limitFor(tier, "proofFirst") > 0) {
    const [{ data: refs }, { data: pub }] = await Promise.all([
      supabase.from("portfolio_items").select("ref_name, ref_role, ref_org, achievement, title").eq("kind", "reference").eq("confirm_status", "confirmed").limit(6),
      supabase.from("sports_profiles").select("is_public, public_code").eq("user_id", user.id).maybeSingle()
    ]);
    confirmed = (refs || []).filter((r) => r.ref_name).map((r) => ({ name: clean(r.ref_name, 80), role: clean(r.ref_role, 80), org: clean(r.ref_org, 80), achievement: clean(r.achievement || r.title, 300) }));
    proofUrl = pub?.is_public && pub.public_code ? `https://theassist.vercel.app/p/${pub.public_code}` : "";
    if ((confirmed.length || proofUrl) && !(await useFeature(user.id, tier, "proofFirst"))) { confirmed = []; proofUrl = ""; }
  }
  const res = await tailorApplication({ achievements: profile.achievements, skills: eff.skills.map(label).join(", "), goal: profile.goal, job: target, confirmed, proofUrl });
  if (res.error) return { error: t(`ai.${res.error}`) };
  await spendAnswer(user.id, CREDIT_COST.tailor_application);
  return res;
}

// Recruiter check (Pro only, 5 Dec 2026): an AI recruiter matched to the user's level reads the tailored
// application (the version the user edited) the way a first screen would. It reads; the user decides what to change.
export async function recruiterCheckFor(job, pasted, letter, bullets) {
  const { supabase, user } = await currentUser();
  const { t, lang } = await getT();
  const tier = tierOf(user, await billingStatus(user.id));
  // Checked before the AI call so a used-up try never costs an AI answer.
  if ((await featuresLeft(user.id, tier)).recruiter < 1) return { error: limitMessage(t, tier, "recruiter"), upgrade: true };
  if (!(await canUseAi(user.id, CREDIT_COST.recruiter_check))) return { error: t("billing.notEnough", { n: CREDIT_COST.recruiter_check }), upgrade: true };
  const { data: profile } = await supabase.from("sports_profiles").select("achievements, career_level, is_public, public_code").eq("user_id", user.id).maybeSingle();
  if (!profile || !String(profile.achievements || "").trim()) return { error: t("ai.empty") };
  const target = await jobTarget(job, pasted);
  if (!target.title) return { error: t("jobs.pasteShort") };
  const rec = pickRecruiter(profile.achievements, `${target.title}\n${target.text}`, profile.career_level);
  const proofUrl = profile.is_public && profile.public_code ? `https://theassist.vercel.app/p/${profile.public_code}` : "";
  const res = await recruiterRead({ system: rec.system, achievements: profile.achievements, job: target, letter: clean(letter, 4000),
    bullets: (Array.isArray(bullets) ? bullets : []).map((b) => clean(b, 300)).filter(Boolean).slice(0, 6), proofUrl, lang });
  if (res.error) return { error: t(`ai.${res.error}`) };
  // Counted only once an answer came back, like credits. Checked again here so two tabs can't both get a free try.
  if (!(await useFeature(user.id, tier, "recruiter"))) return { error: limitMessage(t, tier, "recruiter"), upgrade: true };
  await spendAnswer(user.id, CREDIT_COST.recruiter_check);
  return { ...res, level: rec.level, agency: rec.agency, tech: rec.tech };
}

// Interview practice (Pro only): feedback on a written answer to one of the recruiter check's questions,
// from the same recruiter.
export async function practiceAnswerFor(job, pasted, question, answer) {
  const { supabase, user } = await currentUser();
  const { t, lang } = await getT();
  const tier = tierOf(user, await billingStatus(user.id));
  // Checked before the AI call so a used-up try never costs an AI answer.
  if ((await featuresLeft(user.id, tier)).interview < 1) return { error: limitMessage(t, tier, "interview"), upgrade: true };
  if (!clean(answer, 10)) return { error: t("interview.empty") };
  if (!(await canUseAi(user.id, CREDIT_COST.interview_feedback))) return { error: t("billing.notEnough", { n: CREDIT_COST.interview_feedback }), upgrade: true };
  const { data: profile } = await supabase.from("sports_profiles").select("achievements, career_level").eq("user_id", user.id).maybeSingle();
  if (!profile) return { error: t("jobs.passportFirst") };
  const target = await jobTarget(job, pasted);
  const rec = pickRecruiter(profile.achievements, `${target.title}\n${target.text}`, profile.career_level);
  const res = await interviewFeedback({ system: rec.system, achievements: profile.achievements, job: target, question: clean(question, 400), answer: clean(answer, 3000), lang });
  if (res.error) return { error: t(`ai.${res.error}`) };
  if (!(await useFeature(user.id, tier, "interview"))) return { error: limitMessage(t, tier, "interview"), upgrade: true };
  await spendAnswer(user.id, CREDIT_COST.interview_feedback);
  return res;
}

// Goldie's proof review (7 Dec 2026, everyone, 2 credits): three viewpoints on the whole proof page and one next
// step. Private; never stored, never shown on the public page. Credits are spent only when a review comes back.
export async function proofReviewFor() {
  const { supabase, user } = await currentUser();
  const { t, lang } = await getT();
  if (!(await canUseAi(user.id, CREDIT_COST.proof_review))) return { error: t("billing.notEnough", { n: CREDIT_COST.proof_review }), upgrade: true };
  const [{ data: profile }, { data: plan }, { data: items }] = await Promise.all([
    supabase.from("sports_profiles").select("goal, career_level").eq("user_id", user.id).maybeSingle(),
    supabase.from("plans").select("role_idx").eq("user_id", user.id).maybeSingle(),
    supabase.from("portfolio_items").select("*").eq("user_id", user.id).order("created_at", { ascending: false })
  ]);
  if (!items || !items.length) return { error: t("review.noItems") };
  const list = reviewItems(items);
  // Target role: the Passport's chosen path (the "Your target" line), plus the user's own goal if they wrote one.
  const target = [Number.isInteger(plan?.role_idx) && CAREER_PATHS[plan.role_idx] ? CAREER_PATHS[plan.role_idx].name : "", clean(profile?.goal, 200)].filter(Boolean).join("; goal in their words: ");
  const res = await proofReview({ goal: target, level: profile?.career_level, itemsText: list.text, count: list.ids.length, lang });
  if (res.error) return { error: t(`ai.${res.error}`) };
  await spendAnswer(user.id, CREDIT_COST.proof_review);
  const i = res.nextItem - 1;
  return { hiring: res.hiring, skeptic: res.skeptic, peer: res.peer, nextStep: res.nextStep,
    nextId: i >= 0 ? list.ids[i] : "", nextKind: i >= 0 ? list.kinds[i] : "", nextConfirmed: i >= 0 ? list.confirmed[i] : false };
}

// Application tracker and hire report (5 Dec 2026). Adding and "hired" are for everyone; the other statuses
// and follow-up dates are Pro.
const plusDays = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
const STATUSES = ["applied", "interview", "offer", "hired", "rejected"];
const isId = (id) => /^[0-9a-f-]{36}$/i.test(String(id || ""));

// Paste a job link from any site: fills in the title and company (lib/job-link.js). Free for everyone, no AI.
export async function readJobLinkFor(url) {
  await currentUser();
  const { t } = await getT();
  if (!/^https?:\/\//.test(String(url || ""))) return { error: t("tracker.badLink") };
  const job = await readJobLink(clean(url, 500));
  return job ? job : { error: t("tracker.cantRead") };
}

export async function addApplication(title, company, url) {
  const { supabase, user } = await currentUser();
  const { t } = await getT();
  if (!clean(title, 200)) return { error: t("tracker.needTitle") };
  const row = { user_id: user.id, title: clean(title, 200), company: clean(company, 120), url: /^https?:\/\//.test(String(url || "")) ? clean(url, 500) : "", follow_up_on: plusDays(7) };
  // With the per-job proof link columns (026_job_proof_links.sql) if they exist, else without.
  let { data, error } = await supabase.from("applications").insert(row).select(`${APP_COLS}, ${JOB_LINK_COLS}`).single();
  if (error) ({ data, error } = await supabase.from("applications").insert(row).select(APP_COLS).single()); // the request failed whole, so nothing was saved yet
  if (error) return { error: t("tracker.error") };
  revalidatePath("/profile");
  return { app: data };
}

// Statuses and follow-up dates: Pro on every application; free accounts on their 10 most recent, guests on 3.
async function canTrack(supabase, user, id) {
  const tier = tierOf(user, await billingStatus(user.id));
  if (tier === "pro") return true;
  const { data } = await supabase.from("applications").select("id").order("applied_at", { ascending: false }).limit(limitFor(tier, "tracker"));
  return (data || []).some((a) => a.id === id);
}

export async function setApplicationStatus(id, status) {
  const { supabase, user } = await currentUser();
  const { t } = await getT();
  if (!isId(id) || !STATUSES.includes(status)) return { error: t("tracker.error") };
  if (status !== "hired" && !(await canTrack(supabase, user, id))) return { error: t("tracker.limit") };
  const { error } = await supabase.from("applications").update({ status, updated_at: new Date().toISOString() }).eq("id", id);
  if (error) return { error: t("tracker.error") };
  revalidatePath("/profile");
  return { ok: true };
}

export async function setFollowUp(id, date) {
  const { supabase, user } = await currentUser();
  const { t } = await getT();
  if (!isId(id) || (date && !/^\d{4}-\d{2}-\d{2}$/.test(date))) return { error: t("tracker.error") };
  if (!(await canTrack(supabase, user, id))) return { error: t("tracker.limit") };
  const { error } = await supabase.from("applications").update({ follow_up_on: date || null, updated_at: new Date().toISOString() }).eq("id", id);
  return error ? { error: t("tracker.error") } : { ok: true };
}

// Hire report: credit the confirmed references who helped (only the user's own confirmed references count).
export async function creditHire(id, refIds) {
  const { supabase } = await currentUser();
  const { t } = await getT();
  if (!isId(id)) return { error: t("tracker.error") };
  const ids = (Array.isArray(refIds) ? refIds : []).filter(isId).slice(0, 20);
  const { data: refs } = ids.length ? await supabase.from("portfolio_items").select("id").in("id", ids).eq("kind", "reference").eq("confirm_status", "confirmed") : { data: [] };
  const { error } = await supabase.from("applications").update({ credited: (refs || []).map((r) => r.id), updated_at: new Date().toISOString() }).eq("id", id).eq("status", "hired");
  if (error) return { error: t("tracker.error") };
  revalidatePath("/profile");
  return { ok: true };
}

// Adds the 1-week "close the gap" step for a skill to the saved plan, from a gap found by the fit check.
export async function addGapToPlan(tag) {
  const { supabase, user } = await currentUser();
  const { t } = await getT();
  if (!SKILLS[tag]) return { error: t("fit.unknown") };
  const { data: plan } = await supabase.from("plans").select("steps").eq("user_id", user.id).maybeSingle();
  if (!plan) return { error: t("fit.pickTarget") };
  // The step remembers its skill (shown in the reader's language); text is the English version.
  // Plans made before 29 Oct 2026 used "Build <skill>: …" or "<Skill>: …" text without a tag.
  if (plan.steps.some((s) => s.tag === tag || s.text.startsWith(`Build ${label(tag)}:`) || s.text.startsWith(`${label(tag)}:`))) return { ok: true, already: true };
  const step = { tag, text: gapStepIn(dictFor("en"), tag), done: false };
  const { error } = await supabase.from("plans").update({ steps: [...plan.steps.slice(0, -1), step, plan.steps[plan.steps.length - 1]], updated_at: new Date().toISOString() }).eq("user_id", user.id);
  if (error) return { error: t("fit.planError") };
  revalidatePath("/profile");
  return { ok: true };
}

// Makes (or returns) the private link a reference opens to confirm one portfolio reference.
// Needs supabase/007_reference_confirm.sql; returns { error } until it has been run.
export async function referenceConfirmLink(id) {
  const { supabase } = await currentUser();
  const { t } = await getT();
  if (!/^[0-9a-f-]{36}$/i.test(String(id || ""))) return { error: t("confirm.linkError") };
  const { data, error } = await supabase.rpc("reference_confirm_link", { item: id });
  if (error || !data) return { error: t("confirm.linkError") };
  // Confirmation chaser (022_pro_plans.sql): remember when the request was first made.
  const db = adminClient();
  if (db) await db.from("portfolio_items").update({ confirm_requested_at: new Date().toISOString() }).eq("id", id).is("confirm_requested_at", null);
  revalidatePath("/profile");
  return { url: `https://theassist.vercel.app/r/${data}` };
}

// Confirmation chaser: the owner sent a reminder (from their own email or phone); remember when. Pro: always;
// free accounts 3 reminders a month (lib/limits.js). One reminder counts once, however many buttons they press.
export async function markReminded(id) {
  const { supabase, user } = await currentUser();
  if (!/^[0-9a-f-]{36}$/i.test(String(id || ""))) return { error: true };
  const { data: own } = await supabase.from("portfolio_items").select("id, reminded_at").eq("id", id).maybeSingle();
  const db = adminClient();
  if (!own || !db) return { error: true };
  const fresh = own.reminded_at && Date.now() - Date.parse(own.reminded_at) < 3 * 86400000;
  if (!fresh && !(await useFeature(user.id, tierOf(user, await billingStatus(user.id)), "reminder"))) return { error: true };
  await db.from("portfolio_items").update({ reminded_at: new Date().toISOString() }).eq("id", id).eq("user_id", user.id);
  return { ok: true };
}

// Link ownership, step 1: a short code the owner pastes into the page they linked to (video description, bio, post).
export async function linkProofCode(id) {
  const { supabase } = await currentUser();
  const { t } = await getT();
  if (!/^[0-9a-f-]{36}$/i.test(String(id || ""))) return { error: t("trust.linkError") };
  const { data, error } = await supabase.rpc("portfolio_link_code", { item: id });
  if (error || !data) return { error: t("trust.linkError") };
  return { code: data };
}

// Link ownership, step 2: the server opens the page and looks for the code. Only the server can mark a link
// verified (the service-role key); users have no way to set it themselves.
export async function checkLinkProof(id) {
  const { supabase, user } = await currentUser();
  const { t } = await getT();
  if (!/^[0-9a-f-]{36}$/i.test(String(id || ""))) return { error: t("trust.linkError") };
  const { data: item } = await supabase.from("portfolio_items").select("id, url, link_code, kind").eq("id", id).eq("user_id", user.id).maybeSingle();
  if (!item || item.kind !== "link" || !item.link_code) return { error: t("trust.linkError") };
  const admin = adminClient();
  if (!admin) return { error: t("trust.linkUnavailable") };
  const result = await pageContains(item.url, item.link_code);
  if (result === "unreachable") return { error: t("trust.linkUnreachable") };
  if (result === "missing") return { error: t("trust.linkMissing", { code: item.link_code }) };
  const { error } = await admin.from("portfolio_items").update({ link_verified_at: new Date().toISOString() }).eq("id", id).eq("user_id", user.id);
  if (error) return { error: t("trust.linkError") };
  revalidatePath("/profile");
  return { ok: true };
}

// "Name found on this page" (supabase/015_name_check.sql): for links to pages the owner doesn't control
// (a team's staff list, a media guide, a byline), the server opens the page and looks for their full Passport
// name. Refused on sites anyone can post to (their own profile, blog or video), and limited to 10 checks a day.
export async function checkNameOnPage(id) {
  const { supabase, user } = await currentUser();
  const { t } = await getT();
  if (!/^[0-9a-f-]{36}$/i.test(String(id || ""))) return { error: t("trust.linkError") };
  const [{ data: item }, { data: profile }] = await Promise.all([
    supabase.from("portfolio_items").select("id, url, kind").eq("id", id).eq("user_id", user.id).maybeSingle(),
    supabase.from("sports_profiles").select("full_name").eq("user_id", user.id).maybeSingle()
  ]);
  // Links, and credentials with a certificate link (e.g. a Credly or Accredible badge page).
  if (!item || !(item.kind === "link" || (item.kind === "credential" && item.url))) return { error: t("trust.linkError") };
  if (isSelfHost(item.url)) return { error: t("trust.nameSelfHost") };
  const name = String(profile?.full_name || "").trim();
  if (!isFullName(name)) return { error: t("trust.nameNeedFull") };
  const admin = adminClient();
  if (!admin) return { error: t("trust.linkUnavailable") };
  const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const { count, error: countError } = await admin.from("name_checks").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("checked_at", since);
  if (countError) return { error: t("trust.linkUnavailable") }; // 015_name_check.sql not run yet
  if ((count || 0) >= 10) return { error: t("trust.nameLimit") };
  await admin.from("name_checks").insert({ user_id: user.id });
  const result = await pageHasName(item.url, name);
  if (result === "unreachable") return { error: t("trust.linkUnreachable") };
  if (result === "missing") return { error: t("trust.nameMissing", { name }) };
  const { error } = await admin.from("portfolio_items")
    .update({ name_found_at: new Date().toISOString(), name_found_on: hostOf(item.url).slice(0, 120), name_found_as: name.slice(0, 100) })
    .eq("id", id).eq("user_id", user.id);
  if (error) return { error: t("trust.linkError") };
  revalidatePath("/profile");
  return { ok: true };
}
