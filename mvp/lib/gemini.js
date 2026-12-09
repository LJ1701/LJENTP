import "server-only";
import { GoogleGenAI } from "@google/genai";
import { LANG_ENGLISH } from "./i18n";
import { recordAiCall } from "./ai-log";

// Turns the user's achievements into three resume bullets with Google Gemini. Runs only on the server
// (the "server-only" import makes the build fail if browser code ever imports this file), so
// GEMINI_API_KEY never reaches a visitor's browser.
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash";
// Free tier allows only about 20 requests a day per model, counted separately for each model. When the main
// model's daily limit is used up, the lighter model (its own quota) answers instead of showing an error.
const LITE_MODEL = "gemini-3.5-flash-lite";
const TIMEOUT_MS = 15000;

// Worth trying the other model: daily limit used up (429) or Google's servers briefly overloaded (503).
const tryOther = (err) => /429|503|quota|exhaust|rate|overload|unavailable/i.test(String((err && (err.status || err.message)) || ""));

// A brief overload (503) on the main model gets one retry after a short pause before switching models: on
// 5 Nov 2026 the lite model was also returning 503 for structured (JSON) answers, so both failed at once.
// Every successful call is logged for cost tracking (lib/ai-log.js); request.feature names the caller.
async function generate(ai, { feature = "other", ...request }, models = [MODEL, LITE_MODEL]) {
  const call = async (model) => {
    const res = await ai.models.generateContent({ ...request, model });
    await recordAiCall(feature, model, res);
    return res;
  };
  for (let i = 0; i < models.length; i++) {
    try {
      return await call(models[i]);
    } catch (err) {
      if (i === 0 && /503|overload|unavailable/i.test(String((err && (err.status || err.message)) || ""))) {
        await new Promise((r) => setTimeout(r, 1500));
        try { return await call(models[i]); } catch (again) { err = again; }
      }
      if (i === models.length - 1 || !tryOther(err)) throw err;
    }
  }
}

const INSTRUCTIONS = `You write resume bullets for someone looking for work in the sports industry.
Use ONLY facts stated in their achievements. Never invent numbers, results, titles, employers or dates.
If a number is not in the achievements, do not add one. Write exactly 3 bullets, one per line,
each starting with a strong past-tense verb, at most 25 words each. No intro, no markdown, no bullet symbols.`;

// Problems come back as codes; the page shows the matching message from locales/<lang>.js ("ai.<code>").
const FALLBACK = { noKey: "noKey", limit: "limit", slow: "slow", error: "error", empty: "empty" };

// Tells the AI which language to write in (job search words stay English: the employer boards are in English).
const languageRule = (lang) => (lang && lang !== "en"
  ? `\nLANGUAGE: write every text the user reads (reply, next_step, follow_ups, action_query, bullets) in ${LANG_ENGLISH[lang] || "English"}. Quote achievement lines exactly as written (any language). Keep job_keywords in English.`
  : "");

// Numbers in a bullet must appear in the achievements; anything else was invented, so the bullet is dropped.
function inventsNumbers(bullet, achievements) {
  const source = achievements.replace(/,/g, "");
  return (bullet.replace(/,/g, "").match(/\d+(\.\d+)?/g) || []).some((n) => !source.includes(n));
}

export async function honestBullets(achievements, lang = "en") {
  const text = String(achievements || "").trim();
  if (!text) return { error: FALLBACK.empty };
  if (!process.env.GEMINI_API_KEY) return { error: FALLBACK.noKey };
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const res = await generate(ai, { feature: "resume_bullets",
      contents: `Achievements:\n${text.slice(0, 4000)}`,
      // Minimal thinking: tested at ~1.5 s with complete answers. Default thinking took 35 s, and its
      // thinking also used up a small output limit, cutting answers off mid-sentence.
      config: { systemInstruction: INSTRUCTIONS + languageRule(lang), temperature: 0.3, maxOutputTokens: 1500, thinkingConfig: { thinkingLevel: "minimal" }, abortSignal: AbortSignal.timeout(TIMEOUT_MS) }
    });
    const lines = String(res.text || "")
      .split("\n")
      .map((l) => l.replace(/^[\s\-•*\d.)]+/, "").trim())
      .filter(Boolean);
    const kept = lines.filter((l) => !inventsNumbers(l, text)).slice(0, 3);
    if (!kept.length) return { error: FALLBACK.error };
    return { bullets: kept, dropped: lines.length - kept.length };
  } catch (err) {
    const msg = String((err && (err.status || err.message)) || "");
    if (/429|quota|exhaust|rate/i.test(msg)) return { error: FALLBACK.limit };
    if (/abort|timeout/i.test(msg) || (err && err.name === "AbortError")) return { error: FALLBACK.slow };
    console.error("Gemini call failed:", msg.slice(0, 200));
    return { error: FALLBACK.error };
  }
}

// ---------- Resume reader (PDF or photo) ----------
// Copies the text out of an uploaded resume PDF or a photo of a printed resume (base64), so the Passport's
// resume filler can read it. The model only transcribes; the filler then uses the same keyword rules as a
// pasted resume. Photo types follow Google's image docs (JPEG, PNG, WebP, HEIC/HEIF; whole request under 20 MB).
const PDF_INSTRUCTIONS = `Copy out the text of this resume exactly as written.
Put each heading, job line and bullet point on its own line. Keep the original words, numbers and order.
Do not summarize, rewrite, fix, translate or add anything. Plain text only, no markdown.
If it is a photo: copy only words you can read clearly. Leave out anything blurry, dark or cut off; never guess a word or number.
Answer in JSON:
- "is_resume": false if this is not a resume or CV (a picture of something else, a blank page, a different document).
- "clarity": "clear" if every word is easy to read; "partly_unclear" if some words are hard to read; "unreadable" if most of it is blurry, dark or too small to read with certainty. When in doubt, choose the less clear option.
- "text": the copied text, or "" when it is not a resume or unreadable.`;

// Structured answer, so the code (not the AI's wording) decides whether to trust the text.
const READ_SCHEMA = {
  type: "object",
  properties: {
    is_resume: { type: "boolean" },
    clarity: { type: "string", enum: ["clear", "partly_unclear", "unreadable"] },
    text: { type: "string" }
  },
  required: ["is_resume", "clarity", "text"]
};

export const READABLE_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];

export async function pdfText(base64, mimeType = "application/pdf") {
  if (!READABLE_TYPES.includes(mimeType)) return { error: "type" };
  if (!process.env.GEMINI_API_KEY) return { error: "noKey" };
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const res = await generate(ai, { feature: "resume_read",
      contents: [{ role: "user", parts: [{ inlineData: { mimeType, data: base64 } }, { text: "Copy out this resume's text." }] }],
      config: { systemInstruction: PDF_INSTRUCTIONS, temperature: 0, maxOutputTokens: 6000, thinkingConfig: { thinkingLevel: "minimal" }, responseMimeType: "application/json", responseJsonSchema: READ_SCHEMA, abortSignal: AbortSignal.timeout(30000) }
    });
    let out;
    try { out = JSON.parse(String(res.text || "{}")); } catch { return { error: "unreadable" }; }
    const text = String(out.text || "").trim();
    // Not a resume, unreadable, or nothing copied: refuse rather than fill the Passport with guesses.
    if (out.is_resume !== true || out.clarity === "unreadable" || !["clear", "partly_unclear"].includes(out.clarity) || !text) return { error: "unreadable" };
    // Some words were hard to read: the text is used, but the page asks the user to check every line.
    // The model's own "partly unclear" isn't enough on its own: on a blurry photo the backup model (flash-lite)
    // said "partly unclear" and still guessed numbers (500 for 800 in 3 of 6 reads, 9 Dec 2026). So the code
    // trusts no number from an unclear read: each one becomes "___" for the user to type in.
    if (out.clarity === "partly_unclear") {
      const blanked = text.replace(/\d(?:[\d.,]*\d)?/g, "___");
      return { text: blanked, unclear: true, blankedNumbers: blanked !== text };
    }
    return { text, unclear: false };
  } catch (err) {
    const msg = String((err && (err.status || err.message)) || "");
    if (/429|quota|exhaust|rate/i.test(msg)) return { error: "limit" };
    if (/abort|timeout|503|overload|unavailable/i.test(msg) || (err && err.name === "AbortError")) return { error: "slow" };
    console.error("Resume read failed:", msg.slice(0, 200));
    return { error: "error" };
  }
}

// ---------- Career Coach chat ----------
// Unlike a general chatbot, the coach is given the user's saved profile, matches and plan (read on the
// server, never from the browser), must quote evidence from their own achievements, and can suggest one
// of the app's career paths, which the page turns into a real "Make this my target role" button.
const COACH_RULES = `You are Goldie, the The Assist guide and career coach: a friendly gold ball with the The Assist logo.
You help one person find a career in the sports industry (any sport, any background) and use the app.
Personality: upbeat, warm, short sentences, a light sports touch. Never cheesy, never more than one sports pun.
You are given their saved Sports Profile, their top career matches and their plan. Use them in every answer.
HOW THE APP WORKS (use this to guide them):
1 Passport: name, city, where they are now, skills, interests, goal, and achievements one per line (their proof). They can paste a resume to fill it in. Saving updates everything.
2 Your path: their top sports career matches (8 paths), the skills they have and what is missing. "Make this my target" puts a plan inside that match; ticking a plan step asks what they did and saves it as a new achievement (proof).
3 Jobs & internships: real postings from any country (the user picks the country above the search), each with a Fit check that shows proof, ticked-only skills and gaps; gaps can be added to the plan.
4 Proof: a public proof link to paste into applications (can be turned off) and honest resume bullets.
You (Goldie) are in the corner of every page: questions, job searches, and interview practice for their target role.
Guests can save their Passport with an email at the top of the page.
Rules:
- Only talk about sports careers, their profile, matches, plan, applications, interviews and how to use this app. Politely decline anything else in one sentence.
- Never invent facts: no salaries, no statistics, no achievements they did not write. Never write job postings or employer names yourself.
- CLAIMS THEY ASK YOU TO MAKE: if they ask you to say, add or write something about themselves that is not in their ACHIEVEMENTS (e.g. "say I managed a team of 50"), never repeat it as true, never praise it and never say you will add it. Say you can only use what's in their Passport, and that if it really happened they can add it to their achievements themselves and back it up with proof (a file, a link, or a reference who confirms it). Put nothing about it in "evidence".
- JOBS AND INTERNSHIPS: whenever they ask for jobs, internships, openings or where to apply, ALWAYS set action "search_jobs". The app then searches real postings (Adzuna plus the career boards of sports employers) and shows them directly under your reply. Never tell them to go search somewhere else, never say you can't show listings. In "reply" just introduce the results in one or two sentences without saying how many or which ones you found, because you cannot see them (e.g. "Here's what's open for sports marketing internships right now. Your social media work is a strong fit for this kind of role.").
- Only use numbers that appear in their profile or plan.
- When you refer to their experience or skills, or recommend a career or match, copy the 1 or 2 achievement lines that show it into "evidence" (word for word, from the ACHIEVEMENTS list only).
- GROUNDING: facts about this user (their profile, achievements, plan, portfolio, references, confirmations, applications, skill tasks, credits) and facts about this app must come ONLY from SOURCES below. Put the ids of the sources you used in "sources" (e.g. ["S2","S4"]); this does not replace "evidence": still copy the exact achievement lines you rely on into "evidence". If they ask for such a fact and SOURCES don't contain it, "reply" must start with exactly "I couldn't find this" (in their language), then at most one short sentence on where in the app they could add or check it; "sources" = [] and "evidence" = []. Never guess, never fill gaps from general knowledge, never invent salaries, dates, names or statuses.
- GENERAL ADVICE: how-to career advice that is not about their records (e.g. "how do I write a follow-up email?") is allowed: set "general" true and "sources" []. Otherwise "general" is false.
- OTHER PEOPLE: you only have this user's SOURCES. Never describe, guess or invent anything about another user, their Passport, achievements or references; if asked, reply "I couldn't find this" and say you can only see their own Passport.
- Keep "reply" under 120 words, warm and direct, plain text, no markdown.
- "next_step" is one concrete action they can do this week.
- "suggest_role" is the number of ONE career path from the CAREER PATHS list if recommending a path fits the question, otherwise -1.
- "follow_ups" are 3 short questions (under 10 words) they might ask you next, written in their voice.
- "action" moves the page for them. Use it ONLY when they ask to see, go to, open or find something, otherwise "none":
  go_passport, go_matches, go_jobs, go_plan, go_proof (scroll to that step); search_jobs (see JOBS AND INTERNSHIPS); start_tour (they want a tour or don't know where to start).
- For search_jobs fill: "job_keywords" = 0 to 4 words for the kind of role, plus "internship" if they want internships (e.g. "marketing internship", "video analyst", "NBA social media"); never the words sports, job or jobs; empty for any sports job. "job_location" = a place ONLY if they named one, their profile CITY only if they said near me / nearby / local, otherwise "" (anywhere). "action_query" = a short label like "Sports marketing internships in Spain" (use JOB SEARCH COUNTRY).`;

const INTERVIEW_RULES = `
INTERVIEW PRACTICE MODE: act as a hiring manager for their target role.
- If the last message is not an answer yet, ask ONE realistic interview question for that role in "reply".
- If they just answered, give short honest feedback in "reply": one thing that worked, one thing to fix, and which of their achievement lines would make the answer stronger (put those in "evidence"). Then ask the next question.
- Coach them to use the STAR method (situation, task, action, result) without inventing results for them.`;

// Things Goldie can do on the page. The browser only acts on these names, so the AI can't trigger anything else.
const ACTIONS = ["none", "go_passport", "go_matches", "go_jobs", "go_plan", "go_proof", "search_jobs", "start_tour"];

const COACH_SCHEMA = {
  type: "object",
  properties: {
    reply: { type: "string" },
    evidence: { type: "array", items: { type: "string" } },
    sources: { type: "array", items: { type: "string" } },
    general: { type: "boolean" },
    next_step: { type: "string" },
    suggest_role: { type: "integer" },
    follow_ups: { type: "array", items: { type: "string" } },
    action: { type: "string", enum: ACTIONS },
    action_query: { type: "string" },
    job_keywords: { type: "string" },
    job_location: { type: "string" }
  },
  required: ["reply", "evidence", "sources", "general", "next_step", "suggest_role", "follow_ups", "action"]
};

const COACH_FALLBACK = { ...FALLBACK, limit: "coachLimit", slow: "coachSlow", error: "coachError" };

// context: { profileText, achievements (array of lines), contextText (everything the coach may cite),
//   sources: [{ id, label }] (lib/coach-sources.js; the only ids Goldie may cite) }
export async function coachReply(context, history, mode, lang = "en") {
  if (!process.env.GEMINI_API_KEY) return { error: FALLBACK.noKey };
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const res = await generate(ai, { feature: "coach",
      contents: history.map((m) => ({ role: m.role === "coach" ? "model" : "user", parts: [{ text: m.text }] })),
      config: {
        systemInstruction: COACH_RULES + (mode === "interview" ? INTERVIEW_RULES : "") + languageRule(lang) + "\n\n" + context.profileText,
        temperature: 0.5,
        maxOutputTokens: 2000,
        thinkingConfig: { thinkingLevel: "minimal" },
        responseMimeType: "application/json",
        responseJsonSchema: COACH_SCHEMA,
        abortSignal: AbortSignal.timeout(TIMEOUT_MS)
      }
    });
    const out = JSON.parse(String(res.text || "{}"));
    const reply = String(out.reply || "").trim();
    if (!reply) return { error: COACH_FALLBACK.error };

    // Proof check: evidence must be one of the user's own achievement lines (case and spacing ignored).
    const norm = (s) => String(s).toLowerCase().replace(/\s+/g, " ").trim();
    const lines = new Map(context.achievements.map((l) => [norm(l), l]));
    const quoted = (Array.isArray(out.evidence) ? out.evidence : []).map(norm);
    const evidence = [...new Set(quoted.filter((q) => lines.has(q)).map((q) => lines.get(q)))].slice(0, 3);
    const droppedEvidence = quoted.filter((q) => !lines.has(q)).length;

    // Source check: only ids that were really sent count; each becomes its label for the chat ("From: ...").
    const byId = new Map((context.sources || []).map((x) => [x.id, x.label]));
    const notFound = /^\s*I couldn.?t find this/i.test(reply);
    const sources = notFound ? [] : [...new Set((Array.isArray(out.sources) ? out.sources : []).map((x) => String(x).trim()).filter((x) => byId.has(x)))].slice(0, 5).map((x) => byId.get(x));

    // Number guard: numbers in the answer that appear nowhere in the profile, plan or the user's messages.
    const source = (context.contextText + " " + history.filter((m) => m.role === "user").map((m) => m.text).join(" ")).replace(/,/g, "");
    const unverified = [...new Set(((reply + " " + (out.next_step || "")).replace(/,/g, "").match(/\d+(\.\d+)?/g) || []))].filter((n) => !source.includes(n));

    // No role button during interview practice: the target role is already chosen.
    const role = mode !== "interview" && Number.isInteger(out.suggest_role) && out.suggest_role >= 0 && out.suggest_role <= 7 ? out.suggest_role : -1;
    return {
      reply,
      evidence,
      droppedEvidence,
      sources,
      general: mode !== "interview" && !notFound && !sources.length && out.general === true,
      unverified,
      nextStep: String(out.next_step || "").trim().slice(0, 300),
      suggestRole: role,
      followUps: (Array.isArray(out.follow_ups) ? out.follow_ups : []).map((f) => String(f).trim().slice(0, 80)).filter(Boolean).slice(0, 3),
      // No page actions in interview practice: the user is answering questions, not navigating.
      action: mode !== "interview" && ACTIONS.includes(out.action) ? out.action : "none",
      actionQuery: String(out.action_query || "").trim().slice(0, 200),
      jobKeywords: clip(out.job_keywords, 40).replace(/\b(sports?|jobs?)\b/gi, "").replace(/\s+/g, " ").trim(),
      jobLocation: clip(out.job_location, 60)
    };
  } catch (err) {
    const msg = String((err && (err.status || err.message)) || "");
    if (/429|quota|exhaust|rate/i.test(msg)) return { error: COACH_FALLBACK.limit };
    if (/abort|timeout|503|overload|unavailable/i.test(msg) || (err && err.name === "AbortError")) return { error: COACH_FALLBACK.slow };
    console.error("Coach call failed:", msg.slice(0, 200));
    return { error: COACH_FALLBACK.error };
  }
}

// Trims and shortens text from the AI before it is used.
const clip = (s, n) => String(s || "").replace(/\s+/g, " ").trim().slice(0, n);

// ---------- Tailor an application to one job ----------
// Resume bullets and a short cover letter for one posting, written ONLY from the user's own achievements and
// the posting. Bullets that add a number the user never wrote are dropped; numbers in the letter that are in
// neither the achievements nor the posting are returned as "unverified" so the page can flag them.
const TAILOR_RULES = `You help someone apply for one specific job in the sports industry.
You get their ACHIEVEMENTS (their own words), their SKILLS and GOAL, and the JOB POSTING.
Use ONLY facts stated in the achievements. Never invent numbers, results, job titles, employers, dates,
tools or qualifications. If a number is not in the achievements, do not add one. Do not state the person's
education, school, degree, student status, age or years of experience unless the achievements say it.
1. bullets: 3 to 5 resume bullets that put the achievements most relevant to THIS job first, rephrased in the
   posting's own words where the meaning is the same. Each starts with a strong past-tense verb, at most 25 words.
2. cover_letter: under 200 words, 3 short paragraphs: why this role at this employer (use the posting), the 2 or 3
   achievements that best match its requirements (quote facts exactly), and a short close. No placeholders like
   [Name]; no greeting name if none is given ("Dear hiring team,"). Plain text, paragraphs separated by a blank line.
3. matched: the posting's requirements the achievements really show (short phrases). Never list education or
   student status here unless an achievement states it.
4. gaps: requirements the achievements do not show yet (short phrases). Never claim these in bullets or letter.
Write everything in the same language as the job posting.`;

const TAILOR_SCHEMA = {
  type: "object",
  properties: {
    bullets: { type: "array", items: { type: "string" } },
    cover_letter: { type: "string" },
    matched: { type: "array", items: { type: "string" } },
    gaps: { type: "array", items: { type: "string" } }
  },
  required: ["bullets", "cover_letter", "matched", "gaps"]
};

// Proof-first application (Pro, 5 Dec 2026): the letter may cite work a named person confirmed, word for word,
// and end with the user's proof link, so the employer sees confirmations, not just claims.
const PROOF_FIRST = `
5. CONFIRMED WORK is work a named person confirmed from their work account. In the cover letter, cite the 1 or 2
   confirmations most relevant to this job, using the name, role and organisation exactly as given, for example:
   "...which Jordan Rivera, Operations Manager at the Texas Legends, confirmed." Never change or add to them.
6. End the letter with one plain line that gives the PROOF LINK, the candidate's own page, for example:
   "My work, and who confirmed it: <link>". Use the link exactly as given.`;

export async function tailorApplication({ achievements, skills, goal, job, confirmed = [], proofUrl = "" }) {
  const text = String(achievements || "").trim();
  if (!text) return { error: FALLBACK.empty };
  if (!process.env.GEMINI_API_KEY) return { error: FALLBACK.noKey };
  const posting = [`TITLE: ${job.title}`, `EMPLOYER: ${job.company || "(not given)"}`, job.location ? `LOCATION: ${job.location}` : "", `POSTING:\n${job.text}`].filter(Boolean).join("\n").slice(0, 8000);
  const proofFirst = confirmed.length > 0 || !!proofUrl;
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const res = await generate(ai, { feature: "tailor_application",
      contents: `ACHIEVEMENTS:\n${text.slice(0, 4000)}\n\nSKILLS: ${skills || "(none ticked)"}\nGOAL: ${goal || "(not given)"}\n\nJOB POSTING:\n${posting}`
        + (proofFirst ? `\n\nCONFIRMED WORK:\n${confirmed.map((c) => `- "${c.achievement}" confirmed by ${c.name}${c.role ? `, ${c.role}` : ""}${c.org ? ` at ${c.org}` : ""}`).join("\n")}\n\nPROOF LINK: ${proofUrl || "(none)"}` : ""),
      config: {
        systemInstruction: TAILOR_RULES + (proofFirst ? PROOF_FIRST : ""), temperature: 0.3, maxOutputTokens: 2500,
        responseMimeType: "application/json", responseSchema: TAILOR_SCHEMA,
        thinkingConfig: { thinkingLevel: "minimal" }, abortSignal: AbortSignal.timeout(25000)
      }
    });
    const out = JSON.parse(String(res.text || "{}"));
    const all = (Array.isArray(out.bullets) ? out.bullets : []).map((b) => String(b).replace(/^[\s\-•*]+/, "").trim()).filter(Boolean);
    const bullets = all.filter((b) => !inventsNumbers(b, text)).slice(0, 5);
    const letter = String(out.cover_letter || "").trim();
    if (!bullets.length && !letter) return { error: FALLBACK.error };
    const known = `${text} ${posting} ${confirmed.map((c) => c.achievement).join(" ")}`.replace(/,/g, "");
    const unverified = [...new Set((letter.replace(/https?:\/\/\S+/g, "").replace(/,/g, "").match(/\d+(\.\d+)?/g) || []).filter((n) => !known.includes(n)))];
    const clean = (a) => (Array.isArray(a) ? a.map((x) => String(x).trim()).filter(Boolean).slice(0, 6) : []);
    const cited = confirmed.filter((c) => c.name && letter.includes(c.name)).map((c) => c.name);
    return { bullets, dropped: all.length - bullets.length, letter, unverified, matched: clean(out.matched), gaps: clean(out.gaps), proofFirst, cited };
  } catch (err) {
    const msg = String((err && (err.status || err.message)) || "");
    if (/429|quota|exhaust|rate/i.test(msg)) return { error: FALLBACK.limit };
    if (/abort|timeout/i.test(msg) || (err && err.name === "AbortError")) return { error: FALLBACK.slow };
    console.error("Gemini tailor failed:", msg.slice(0, 200));
    return { error: FALLBACK.error };
  }
}

// Recruiter check (Pro, 5 Dec 2026): an AI recruiter matched to the user's level (lib/recruiter.js) reads the
// tailored application the way a first screen would, before the employer does. It reads; it doesn't rewrite.
const STR = { type: "string" }, LIST = { type: "array", items: { type: "string" } };
const RECRUITER_SCHEMA = {
  type: "object",
  properties: {
    keep_reading: { type: "string", enum: ["yes", "maybe", "no"] }, why: STR,
    scorecard: { type: "array", items: { type: "object", properties: { must_have: STR, status: { type: "string", enum: ["proven", "claimed", "missing"] }, note: STR }, required: ["must_have", "status", "note"] } },
    skip_phrases: LIST, unsupported: LIST, fixes: LIST, questions: LIST
  },
  required: ["keep_reading", "why", "scorecard", "skip_phrases", "unsupported", "fixes", "questions"]
};

export async function recruiterRead({ system, achievements, job, letter, bullets, proofUrl, lang = "en" }) {
  if (!String(letter || "").trim() && !(bullets || []).length) return { error: FALLBACK.empty };
  if (!process.env.GEMINI_API_KEY) return { error: FALLBACK.noKey };
  const posting = [`TITLE: ${job.title}`, `EMPLOYER: ${job.company || "(not given)"}`, `POSTING:\n${job.text}`].join("\n").slice(0, 8000);
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const res = await generate(ai, { feature: "recruiter_check",
      contents: `ACHIEVEMENTS:\n${String(achievements || "").slice(0, 4000)}\n\nJOB:\n${posting}\n\nPROOF LINK (the candidate's own page): ${proofUrl || "(none)"}\n\nAPPLICATION (cover letter):\n${String(letter || "").slice(0, 4000)}\n\nRESUME BULLETS:\n${(bullets || []).join("\n").slice(0, 2000)}`,
      config: {
        systemInstruction: `${system}\nWrite every text field in ${LANG_ENGLISH[lang] || "English"}.`, temperature: 0.3, maxOutputTokens: 2500,
        responseMimeType: "application/json", responseSchema: RECRUITER_SCHEMA,
        thinkingConfig: { thinkingLevel: "minimal" }, abortSignal: AbortSignal.timeout(25000)
      }
    });
    const out = JSON.parse(String(res.text || "{}"));
    const clean = (a, n) => (Array.isArray(a) ? a.map((x) => String(x).trim()).filter(Boolean).slice(0, n) : []);
    const scorecard = (Array.isArray(out.scorecard) ? out.scorecard : []).slice(0, 6)
      .map((r) => ({ must_have: String(r.must_have || "").trim(), status: ["proven", "claimed", "missing"].includes(r.status) ? r.status : "missing", note: String(r.note || "").trim() }))
      .filter((r) => r.must_have);
    if (!scorecard.length && !out.why) return { error: FALLBACK.error };
    return { keep: ["yes", "maybe", "no"].includes(out.keep_reading) ? out.keep_reading : "maybe", why: String(out.why || "").trim(), scorecard,
      skip: clean(out.skip_phrases, 3), unsupported: clean(out.unsupported, 4), fixes: clean(out.fixes, 3), questions: clean(out.questions, 2) };
  } catch (err) {
    const msg = String((err && (err.status || err.message)) || "");
    if (/429|quota|exhaust|rate/i.test(msg)) return { error: FALLBACK.limit };
    if (/abort|timeout/i.test(msg) || (err && err.name === "AbortError")) return { error: FALLBACK.slow };
    console.error("Gemini recruiter check failed:", msg.slice(0, 200));
    return { error: FALLBACK.error };
  }
}

// Interview practice (Pro, 5 Dec 2026): the same recruiter who read the application asks one of their
// questions; the user answers in writing; this gives feedback the way that recruiter would.
const INTERVIEW_SCHEMA = {
  type: "object",
  properties: {
    verdict: { type: "string", enum: ["strong", "okay", "weak"] }, why: STR,
    good: LIST, improve: LIST, outline: LIST
  },
  required: ["verdict", "why", "good", "improve", "outline"]
};

export async function interviewFeedback({ system, achievements, job, question, answer, lang = "en" }) {
  if (!String(answer || "").trim()) return { error: FALLBACK.empty };
  if (!process.env.GEMINI_API_KEY) return { error: FALLBACK.noKey };
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const res = await generate(ai, { feature: "interview_feedback",
      contents: `ACHIEVEMENTS:\n${String(achievements || "").slice(0, 4000)}\n\nJOB: ${job.title}${job.company ? ` at ${job.company}` : ""}\n${String(job.text || "").slice(0, 3000)}\n\nYOUR QUESTION:\n${question}\n\nTHEIR ANSWER:\n${String(answer).slice(0, 3000)}`,
      config: {
        systemInstruction: `${system}\nThis is now a practice interview. You asked YOUR QUESTION; judge THEIR ANSWER like you would in a real screen: is it specific, does it use a real example with a result (situation, action, result), does it answer what you asked, is it the right length. verdict strong/okay/weak with one sentence why; up to 2 things that worked; up to 3 concrete improvements; and an outline (3 to 5 short points) of a stronger answer built ONLY from their ACHIEVEMENTS and their answer. Never invent experience, numbers or results. Write every text field in ${LANG_ENGLISH[lang] || "English"}.`,
        temperature: 0.3, maxOutputTokens: 1500,
        responseMimeType: "application/json", responseSchema: INTERVIEW_SCHEMA,
        thinkingConfig: { thinkingLevel: "minimal" }, abortSignal: AbortSignal.timeout(20000)
      }
    });
    const out = JSON.parse(String(res.text || "{}"));
    const clean = (a, n) => (Array.isArray(a) ? a.map((x) => String(x).trim()).filter(Boolean).slice(0, n) : []);
    if (!out.why) return { error: FALLBACK.error };
    return { verdict: ["strong", "okay", "weak"].includes(out.verdict) ? out.verdict : "okay", why: String(out.why).trim(), good: clean(out.good, 2), improve: clean(out.improve, 3), outline: clean(out.outline, 5) };
  } catch (err) {
    const msg = String((err && (err.status || err.message)) || "");
    if (/429|quota|exhaust|rate/i.test(msg)) return { error: FALLBACK.limit };
    if (/abort|timeout/i.test(msg) || (err && err.name === "AbortError")) return { error: FALLBACK.slow };
    console.error("Gemini interview feedback failed:", msg.slice(0, 200));
    return { error: FALLBACK.error };
  }
}

// Goldie's proof review (7 Dec 2026): one AI call, three viewpoints (hiring manager, skeptic, peer) on the
// user's whole proof page, then ONE next step that serves the network of proof: usually "ask the person who saw
// X to confirm it". Private to the user. It is feedback, never a confirmation: the status of each item comes
// from the database (lib/proof-review.js) and Goldie may not call anything confirmed or verified that isn't.
const REVIEW_RULES = `You are Goldie, the career coach in The Assist, reviewing someone's proof page for a job in the sports industry.
Read their target role, level and numbered PROOF ITEMS. Each item has a status set by the app: trust it exactly.
Give three short, honest, specific viewpoints. Be critical but kind; never flatter.
- hiring: a hiring manager for their target role. Would this page get them an interview? What stands out, what is vague?
- skeptic: someone hunting for claims they would doubt. Quote each specific claim (a number, a result) whose item is NOT confirmed, say plainly that nothing backs it up yet, and say what would.
- peer: someone already doing that job. What do people in this role usually show that is missing here?
Each viewpoint: "take" (one or two sentences) and up to 3 "points". Refer to items by their title, never by number.
Then next_item and next_step: the ONE action that would most strengthen the page.
Prefer asking the person who saw the user's strongest unconfirmed work to confirm it (next_item = that item's number).
If no item names a person, next_step says which item to add a person who saw the work to, and next_item = that item's number.
If there are no useful items, next_item = 0 and next_step says what single piece of work to add first.
Rules: Never say an item is confirmed, verified or checked unless its status says CONFIRMED (or link ownership checked, for that check only).
You are not confirming anything yourself and must not sound like you are. Never invent experience, employers, numbers or results.
No score, no rating out of 10, no hiring verdict. No markdown.`;

const VIEW = { type: "object", properties: { take: { type: "string" }, points: { type: "array", items: { type: "string" } } }, required: ["take", "points"] };
const REVIEW_SCHEMA = {
  type: "object",
  properties: { hiring: VIEW, skeptic: VIEW, peer: VIEW, next_item: { type: "integer" }, next_step: { type: "string" } },
  required: ["hiring", "skeptic", "peer", "next_item", "next_step"]
};

export async function proofReview({ goal, level, itemsText, count, lang = "en" }) {
  if (!String(itemsText || "").trim()) return { error: FALLBACK.empty };
  if (!process.env.GEMINI_API_KEY) return { error: FALLBACK.noKey };
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const res = await generate(ai, { feature: "proof_review",
      contents: `TARGET ROLE: ${String(goal || "not given").slice(0, 200)}\nLEVEL: ${String(level || "not given").slice(0, 40)}\n\nPROOF ITEMS:\n${String(itemsText).slice(0, 6000)}`,
      config: {
        systemInstruction: `${REVIEW_RULES}\nWrite every text field in ${LANG_ENGLISH[lang] || "English"}. Keep item titles exactly as written.`,
        temperature: 0.3, maxOutputTokens: 1800,
        responseMimeType: "application/json", responseSchema: REVIEW_SCHEMA,
        thinkingConfig: { thinkingLevel: "minimal" }, abortSignal: AbortSignal.timeout(20000)
      }
    });
    const out = JSON.parse(String(res.text || "{}"));
    const view = (v) => ({ take: String(v?.take || "").trim(), points: (Array.isArray(v?.points) ? v.points : []).map((x) => String(x).trim()).filter(Boolean).slice(0, 3) });
    const r = { hiring: view(out.hiring), skeptic: view(out.skeptic), peer: view(out.peer) };
    if (!r.hiring.take || !r.skeptic.take || !r.peer.take) return { error: FALLBACK.error };
    const n = Number.isInteger(out.next_item) && out.next_item >= 1 && out.next_item <= count ? out.next_item : 0;
    return { ...r, nextItem: n, nextStep: String(out.next_step || "").trim() };
  } catch (err) {
    const msg = String((err && (err.status || err.message)) || "");
    if (/429|quota|exhaust|rate/i.test(msg)) return { error: FALLBACK.limit };
    if (/abort|timeout/i.test(msg) || (err && err.name === "AbortError")) return { error: FALLBACK.slow };
    console.error("Gemini proof review failed:", msg.slice(0, 200));
    return { error: FALLBACK.error };
  }
}

// "Prove a skill" feedback (lib/assessments.js): private coaching on one timed work sample. Only the candidate
// sees it; the public proof page shows the work itself, never a score. The model checks the answer against the
// task's rubric and its data, and must flag facts that contradict the task data instead of inventing new ones.
const SKILL_RULES = `You review a timed work sample from someone applying for an entry-level sports-industry job.
Judge ONLY against the task, its data and its rubric. Be specific and fair, like a demanding but kind hiring manager.
For every rubric line, say "yes", "partly" or "no" and give one short reason that points to the answer.
Then give up to 2 strengths and up to 3 concrete improvements. Quote or point to the answer; don't rewrite it.
If the answer states a number or fact that contradicts the task data, say so in "errors" (empty list if none).
Never invent facts about the person. No score out of 10, no hiring verdict.`;

const SKILL_SCHEMA = {
  type: "object",
  properties: {
    rubric: { type: "array", items: { type: "object", properties: { criterion: { type: "string" }, met: { type: "string", enum: ["yes", "partly", "no"] }, why: { type: "string" } }, required: ["criterion", "met", "why"] } },
    strengths: { type: "array", items: { type: "string" } },
    improve: { type: "array", items: { type: "string" } },
    errors: { type: "array", items: { type: "string" } }
  },
  required: ["rubric", "strengths", "improve", "errors"]
};

export async function skillFeedback(task, answer, lang = "en") {
  const text = String(answer || "").trim();
  if (!text) return { error: FALLBACK.empty };
  if (!process.env.GEMINI_API_KEY) return { error: FALLBACK.noKey };
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    // The main model sometimes takes 25 s+ on this long prompt (seen 1 Dec 2026, entry and executive tasks alike),
    // while the lite model answers in ~2 s. So the main model gets 15 s, then the lite model gets 20 s.
    const ask = (models, ms) => generate(ai, { feature: "skill_feedback",
      contents: `TASK: ${task.title}\nSITUATION: ${task.brief}\n${task.data ? `DATA:\n${task.data}\n` : ""}DELIVER: ${task.deliver}\nRUBRIC:\n${task.rubric.map((r, i) => `${i + 1}. ${r}`).join("\n")}\n\nTHEIR ANSWER:\n${text.slice(0, 12000)}`,
      config: {
        systemInstruction: SKILL_RULES + (lang && lang !== "en" ? `\nLANGUAGE: write every "why", strength, improvement and error in ${LANG_ENGLISH[lang] || "English"}. Keep "criterion" exactly as given.` : ""),
        temperature: 0.2, maxOutputTokens: 2000,
        responseMimeType: "application/json", responseJsonSchema: SKILL_SCHEMA,
        thinkingConfig: { thinkingLevel: "minimal" }, abortSignal: AbortSignal.timeout(ms)
      }
    }, models);
    const timedOut = (e) => /abort|timeout/i.test(String((e && (e.status || e.message)) || "")) || (e && (e.name === "AbortError" || e.name === "TimeoutError"));
    let res;
    try { res = await ask([MODEL, LITE_MODEL], 15000); }
    catch (err) { if (MODEL === LITE_MODEL || !timedOut(err)) throw err; res = await ask([LITE_MODEL], 20000); }
    const out = JSON.parse(String(res.text || "{}"));
    const list = (a, n) => (Array.isArray(a) ? a.map((x) => String(x).trim().slice(0, 300)).filter(Boolean).slice(0, n) : []);
    const rubric = (Array.isArray(out.rubric) ? out.rubric : []).slice(0, 6).map((r) => ({
      criterion: String(r.criterion || "").slice(0, 200), met: ["yes", "partly", "no"].includes(r.met) ? r.met : "partly", why: String(r.why || "").slice(0, 300)
    })).filter((r) => r.criterion);
    if (!rubric.length) return { error: FALLBACK.error };
    return { rubric, strengths: list(out.strengths, 2), improve: list(out.improve, 3), errors: list(out.errors, 4) };
  } catch (err) {
    const msg = String((err && (err.status || err.message)) || "");
    if (/429|quota|exhaust|rate/i.test(msg)) return { error: FALLBACK.limit };
    if (/abort|timeout/i.test(msg) || (err && err.name === "AbortError")) return { error: FALLBACK.slow };
    console.error("Gemini skill feedback failed:", msg.slice(0, 200));
    return { error: FALLBACK.error };
  }
}

// ---------- Job sheet columns (owner's sheet importer, lib/sheet-jobs.js) ----------
// Only used when a sheet's header names don't say which column is which. The AI answers with row and column
// NUMBERS only; every job detail is then read from the sheet's own cells, so nothing can be invented.
const SHEET_INSTRUCTIONS = `You are given the first rows of a spreadsheet of job openings, one row per line as "rowNumber: cell | cell | ...".
Columns are numbered from 0, left to right. Find the header row and the column numbers for each field.
Never use a column that holds a contact person's name, email or phone. Use -1 when a field has no column.
Answer in JSON with integers: header, title (job title), company (employer), url (the column whose cells are links to the job posting),
location, work_mode (remote/hybrid/on-site), job_type (internship/full-time/part-time), area (sector, category or department), date (deadline or posted date).`;
const SHEET_SCHEMA = {
  type: "object",
  properties: Object.fromEntries(["header", "title", "company", "url", "location", "work_mode", "job_type", "area", "date"].map((k) => [k, { type: "integer" }])),
  required: ["header", "title", "company", "url"]
};
export async function mapSheetColumns(sample) {
  if (!process.env.GEMINI_API_KEY) return null;
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  // Lighter model first: this is a simple lookup, and it keeps the main model's free daily quota for users.
  const res = await generate(ai, { feature: "sheet_columns",
    contents: String(sample).slice(0, 12000),
    config: { systemInstruction: SHEET_INSTRUCTIONS, temperature: 0, maxOutputTokens: 400, thinkingConfig: { thinkingLevel: "minimal" },
      responseMimeType: "application/json", responseJsonSchema: SHEET_SCHEMA, abortSignal: AbortSignal.timeout(TIMEOUT_MS) }
  }, [LITE_MODEL, MODEL]);
  const m = JSON.parse(String(res.text || "{}"));
  for (const k of Object.keys(m)) if (m[k] < 0) delete m[k];
  return m;
}
