import { buildCoachContext } from "./coach-context";
import { ASSESSMENT_BY_ID } from "./assessments";

// Grounding for Goldie (9 Dec 2026): before each AI call, fetch only the records this question needs, only
// from this user's own rows, and label each one so Goldie can cite it and the chat can show where an answer
// came from. No Next.js code here, so the eval script (evals/run.mjs) runs exactly the same code as the app.

// Which extra sections a question needs. The profile and plan are always sent; everything else only when asked.
const SECTION_WORDS = {
  portfolio: /\b(portfolio|proof|reference|referee|confirm\w*|vouch\w*|supervisor|file|link|flyer|video|credential|certific\w*|evidence)|referencia|confirm|preuve|nachweis|prova/i,
  applications: /\b(appl(y|ied|ication|ications)|employer\w*|opened|open(s|ed)? my|interview\w*|offer|follow[- ]?up|tracker|hired|rejected)|solicitud|postul|candidatur|bewerbung/i,
  tasks: /\b(task|tasks|attempt\w*|timed|work sample|skill test|prove a skill|assessment)|tarea|tâche|aufgabe/i,
  credits: /\b(credit\w*|pro plan|subscription|pack|how many (ai )?answers)|crédit|crédito|guthaben/i
};

export function pickSections(question) {
  const q = String(question || "");
  return Object.keys(SECTION_WORDS).filter((k) => SECTION_WORDS[k].test(q));
}

// Reads this user's rows. db is the user's OWN logged-in Supabase client, so the database rules
// (row level security) already refuse other people's rows; every query also filters by user_id.
export async function fetchSources(db, userId, sections) {
  const want = new Set(sections);
  const mine = (table, cols) => db.from(table).select(cols).eq("user_id", userId);
  const [profile, plan, portfolio, applications, attempts] = await Promise.all([
    mine("sports_profiles", "*").maybeSingle(),
    mine("plans", "*").maybeSingle(),
    want.has("portfolio") ? mine("portfolio_items", "id, user_id, kind, title, description, achievement, url, file_name, ref_name, ref_role, ref_org, ref_relation, cred_issuer, confirm_status, confirmer_kind, confirmer_domain, confirm_requested_at, confirm_opened_at, link_verified_at, name_found_on, created_at").order("created_at", { ascending: true }).limit(40) : null,
    want.has("applications") ? mine("applications", "id, user_id, title, company, status, applied_at, follow_up_on, opens, opened_at, last_opened_at").order("applied_at", { ascending: false }).limit(30) : null,
    want.has("tasks") ? mine("assessment_attempts", "id, user_id, task_id, attempt, submitted_at, seconds, limit_minutes, over_time, is_public").order("created_at", { ascending: false }).limit(20) : null
  ]);
  // Belt and braces: drop any row that isn't this user's, whatever the database returned.
  const own = (r) => (r && r.data ? (Array.isArray(r.data) ? r.data : [r.data]).filter((x) => x && x.user_id === userId) : []);
  return {
    profile: own(profile)[0] || null,
    plan: own(plan)[0] || null,
    portfolio: portfolio ? own(portfolio) : null,
    applications: applications ? own(applications) : null,
    attempts: attempts ? own(attempts) : null
  };
}

const day = (d) => (d ? String(d).slice(0, 10) : "");
const clip = (s, n = 160) => String(s || "").replace(/\s+/g, " ").trim().slice(0, n);

function itemStatus(it) {
  if (it.kind === "reference") {
    if (it.confirm_status === "confirmed") return `CONFIRMED from a ${it.confirmer_kind === "work" ? "work" : "personal"} account${it.confirmer_domain ? ` (@${it.confirmer_domain})` : ""}`;
    if (it.confirm_status === "declined") return "they said it isn't right (only the user can see this)";
    if (it.confirm_opened_at) return `not confirmed yet; they opened the request on ${day(it.confirm_opened_at)}`;
    if (it.confirm_requested_at) return `not confirmed yet; request sent ${day(it.confirm_requested_at)}, not opened`;
    return "not confirmed yet; no confirmation request sent";
  }
  if (it.link_verified_at) return "link verified as theirs";
  if (it.name_found_on) return `name found on ${it.name_found_on}`;
  return "added by them, not checked";
}

// Builds the labelled sources. Returns the text for the AI, the ids it may cite, and the profile pieces the
// existing proof checks use (achievement lines, target role).
export function buildSources({ profile, plan, place, portfolio, applications, attempts, credits }) {
  const base = buildCoachContext({ profile, plan, place });
  const sources = [];
  const add = (label, text) => { const id = `S${sources.length + 1}`; sources.push({ id, label, text }); };
  add("Your Passport (profile, achievements, matches, plan)", base.contextText);
  if (portfolio) {
    if (!portfolio.length) add("Portfolio", "Portfolio is empty: no files, links, references or credentials yet.");
    for (const it of portfolio) {
      const kind = it.kind === "reference" ? "Reference" : it.cred_issuer ? "Credential" : it.kind === "file" ? "File" : "Link";
      const name = it.kind === "reference" ? clip(it.ref_name, 80) : clip(it.title, 80);
      add(`Portfolio · ${kind}: ${name}`, [
        it.kind === "reference" ? `Reference ${clip(it.ref_name, 80)}, ${clip(it.ref_role, 80)}${it.ref_org ? ` at ${clip(it.ref_org, 80)}` : ""}${it.ref_relation ? ` (${clip(it.ref_relation, 80)})` : ""}` : `${kind}: ${clip(it.title, 120)}${it.file_name ? ` (file ${clip(it.file_name, 80)})` : ""}${it.cred_issuer ? `, issuer ${clip(it.cred_issuer, 40)}` : ""}`,
        it.description ? `What it shows: ${clip(it.description)}` : "",
        it.achievement ? `Backs the achievement: "${clip(it.achievement, 200)}"` : "",
        `Status: ${itemStatus(it)}`,
        `Added ${day(it.created_at)}`
      ].filter(Boolean).join(". "));
    }
  }
  if (applications) {
    if (!applications.length) add("Applications", "No applications tracked yet.");
    for (const a of applications) {
      add(`Application: ${clip(a.title, 80)}${a.company ? ` · ${clip(a.company, 60)}` : ""}`, [
        `Applied ${day(a.applied_at)}`, `status ${a.status}`,
        a.follow_up_on ? `follow up on ${day(a.follow_up_on)}` : "",
        a.opens > 0 ? `the employer opened this job's proof link ${a.opens} time(s), first on ${day(a.opened_at)}, last on ${day(a.last_opened_at)}` : "the employer has not opened this job's proof link yet"
      ].filter(Boolean).join(", "));
    }
  }
  if (attempts) {
    if (!attempts.length) add("Skill tasks", "No timed skill tasks attempted yet.");
    for (const t of attempts) {
      const task = ASSESSMENT_BY_ID[t.task_id];
      add(`Skill task: ${clip(task ? task.title : t.task_id, 80)} (attempt ${t.attempt})`, t.submitted_at
        ? `Submitted ${day(t.submitted_at)} in ${Math.round((t.seconds || 0) / 60)} of ${t.limit_minutes} minutes${t.over_time ? ", over time" : ""}; ${t.is_public ? "shown on the proof page" : "private"}`
        : `Started, not submitted`);
    }
  }
  if (credits) add("AI credits", credits);
  const contextText = sources.map((s) => `[${s.id}] ${s.label}\n${s.text}`).join("\n\n");
  return { sources, contextText, achievements: base.achievements, target: base.target };
}

// The credits line, from billingStatus() in lib/billing.js (passed in so this file needs no database code).
export function creditsText(s) {
  if (!s || !s.ready) return "";
  if (s.unlimited) return `Unlimited AI credits through the ${s.program?.name || "school"} program.`;
  const left = (s.freeLeft || 0) + (s.proLeft || 0) + (s.packLeft || 0);
  return `${left} AI credits left: ${s.freeLeft || 0} free this month${s.pro ? `, ${s.proLeft} Pro this month` : ""}${s.packLeft ? `, ${s.packLeft} from credit packs` : ""}. Plan: ${s.pro ? "Pro" : "Free"}.`;
}
