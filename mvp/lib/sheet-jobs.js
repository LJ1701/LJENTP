import "server-only";
import { cache } from "react";
import { createClient as plainClient } from "@supabase/supabase-js";
import { locationCountry } from "./countries";
import { mapSheetColumns } from "./gemini";

// Jobs from public job sheets (Google Sheets) that the owner pastes on /owner/sheets (supabase/019_sheet_jobs.sql).
// Only job details are kept (company, title, link, location, dates, the sheet's own labels): contact names,
// emails and phone numbers in a sheet are never read into the app.

// ---------- 1. The sheet link -> a CSV download ----------

// Google Sheets links: /spreadsheets/d/<id>/edit, /preview, /view (tab in ?gid= or #gid=), or a "published to
// the web" link /spreadsheets/d/e/<id>/pubhtml. Returns { id, csv } or null for anything else.
export function sheetCsvUrl(link) {
  let u;
  try { u = new URL(String(link || "").trim()); } catch { return null; }
  if (u.hostname !== "docs.google.com") return null;
  const gid = u.searchParams.get("gid") || (u.hash.match(/gid=(\d+)/) || [])[1] || "";
  const pub = u.pathname.match(/^\/spreadsheets\/d\/e\/([\w-]+)/);
  if (pub) return { id: `e/${pub[1]}`, csv: `https://docs.google.com/spreadsheets/d/e/${pub[1]}/pub?output=csv${gid ? `&gid=${gid}` : ""}` };
  const m = u.pathname.match(/^\/spreadsheets\/d\/([\w-]{20,})/);
  if (!m) return null;
  return { id: m[1], csv: `https://docs.google.com/spreadsheets/d/${m[1]}/export?format=csv${gid ? `&gid=${gid}` : ""}` };
}

// A CSV file -> rows of cells (handles quotes, commas and line breaks inside quotes).
export function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.map((r) => r.map((s) => s.replace(/\s+/g, " ").trim()));
}

// ---------- 2. Which column is which ----------

const isUrl = (s) => /^https?:\/\/\S+$/i.test(String(s || ""));
const FIELDS = {
  title: /\b(role|job|position)\s*(title|name)?\b|^title$|^job$/i,
  company: /\b(organi[sz]ation|company|employer|club|team|organisation|org)\b/i,
  location: /\b(location|city|place|where)\b/i,
  work_mode: /\b(work\s*mode|remote|on-?site|hybrid|workplace)\b/i,
  job_type: /\b(job\s*type|employment|contract|type|level)\b/i,
  area: /\b(sector|category|department|function|domain|industry)\b/i,
  date: /\b(deadline|posted|date|closing)\b/i
};
// Contact columns are never used, even if they hold the only link in a row.
const CONTACT = /\b(contact|recruiter|e-?mail|phone|hiring manager|name of)\b/i;

// The header row and columns found from the header names alone; null if the sheet doesn't look like that.
function mapByNames(rows) {
  for (let h = 0; h < Math.min(rows.length, 25); h++) {
    const head = rows[h];
    const col = {};
    head.forEach((name, i) => {
      if (!name || CONTACT.test(name)) return;
      for (const [f, re] of Object.entries(FIELDS)) {
        if (f === "area") { if (re.test(name)) (col.area ||= []).push(i); continue; }
        if (col[f] === undefined && re.test(name)) { col[f] = i; break; }
      }
    });
    if (col.title === undefined || col.company === undefined) continue;
    const url = linkColumn(rows.slice(h + 1, h + 60), head);
    if (url === undefined) continue;
    return { header: h, ...col, url };
  }
  return null;
}

// The column that holds the posting links: the one where most rows are web addresses (not a contact column).
function linkColumn(sample, head) {
  let best, bestN = 0;
  for (let i = 0; i < (head || sample[0] || []).length; i++) {
    if (head && CONTACT.test(head[i] || "")) continue;
    const n = sample.filter((r) => isUrl(r[i])).length;
    if (n > bestN) { best = i; bestN = n; }
  }
  return bestN >= Math.max(1, Math.floor(sample.filter((r) => r.some(Boolean)).length / 2)) ? best : undefined;
}

// Header names didn't work: ask the AI which row is the header and which column is which. It only names
// column numbers; every job detail still comes from the sheet's own cells.
async function mapWithAi(rows) {
  const sample = rows.slice(0, 20).map((r, i) => `${i}: ${r.slice(0, 15).map((c) => c.slice(0, 60)).join(" | ")}`).join("\n");
  const m = await mapSheetColumns(sample);
  if (!m || !Number.isInteger(m.header) || !Number.isInteger(m.title) || !Number.isInteger(m.company)) return null;
  const head = rows[m.header] || [];
  const url = Number.isInteger(m.url) && !CONTACT.test(head[m.url] || "") ? m.url : linkColumn(rows.slice(m.header + 1, m.header + 60), head);
  if (url === undefined) return null;
  const pick = (k) => (Number.isInteger(m[k]) && !CONTACT.test(head[m[k]] || "") ? m[k] : undefined);
  return { header: m.header, title: m.title, company: m.company, url, location: pick("location"), work_mode: pick("work_mode"),
    job_type: pick("job_type"), date: pick("date"), area: [pick("area")].filter((x) => x !== undefined) };
}

// ---------- 3. One row -> one job, organised ----------

// The posting's own ID where the job site has one, so the same job under two addresses still counts once.
export function jobKey(link) {
  let u;
  try { u = new URL(String(link).trim()); } catch { return ""; }
  const host = u.hostname.toLowerCase().replace(/^www\./, "");
  const path = u.pathname.replace(/\/+$/, "");
  const q = (k) => u.searchParams.get(k);
  let m;
  // Greenhouse: boards.greenhouse.io/x/jobs/123, job-boards.greenhouse.io/x/jobs/123, or any site with ?gh_jid=123.
  if (q("gh_jid")) return `gh:${q("gh_jid")}`;
  if (/greenhouse\.io$/.test(host) && (m = path.match(/\/jobs\/(\d+)/))) return `gh:${m[1]}`;
  if (host === "jobs.lever.co" && (m = path.match(/\/[\w-]+\/([0-9a-f-]{36})/i))) return `lv:${m[1].toLowerCase()}`;
  if (host === "jobs.ashbyhq.com" && (m = path.match(/\/[^/]+\/([0-9a-f-]{36})/i))) return `ab:${m[1].toLowerCase()}`;
  if (/linkedin\.com$/.test(host)) {
    if ((m = path.match(/\/jobs\/view\/(?:[^/]*-)?(\d{6,})/))) return `li:${m[1]}`;
    if (q("currentJobId")) return `li:${q("currentJobId")}`;
  }
  if (host === "jobs.smartrecruiters.com" && (m = path.match(/^\/[^/]+\/(\d{6,})/))) return `sr:${m[1]}`;
  // Anything else: the address without tracking bits (utm_…, ref, source…), case-insensitive host.
  const keep = [...u.searchParams].filter(([k]) => !/^(utm_|ref|src|source|trk|fbclid|gclid|lang|locale|mode)/i.test(k)).sort();
  return `url:${host}${path.toLowerCase()}${keep.length ? `?${new URLSearchParams(keep)}` : ""}`;
}
export const matchKey = (j) => `m:${[j.company, j.title, j.location].map((s) => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()).join("|")}`;

// Career area: the app's 8 career paths (lib/careers.js CAREER_PATHS), from the title and the sheet's labels.
// Checked in this order, so "Marketing Analyst" is marketing and "Video Analyst" is video. null = none fits.
const AREAS = [
  [3, /\bcoach|trainer\b|strength (and|&) conditioning|academy (coach|manager)|player development/i],
  [1, /\bvideo (analyst|coordinator|scout)|performance analys|match analys|film (room|analyst)/i],
  [4, /\bscout|recruit(ment)? analyst|data scien|analytics|analyst|statistic|research(er)?\b/i],
  [2, /\bjournalis|broadcast|reporter|writer|editor\b|commentat|presenter|podcast|producer/i],
  [0, /\bcontent|social media|creator|videograph|photograph|designer|creative|digital (producer|editor)/i],
  [5, /\bmarketing|sponsor|partnership|commercial|brand|sales|business development|account (manager|executive)|ticket|crm|fan engagement|retail|licens/i],
  [6, /\bevent|game ?day|match ?day|venue|stadium|operations coordinator|hospitality|facilit/i],
  [7, /\boperations|front office|general manager|administrat|coordinator|assistant|office|hr\b|people|finance|legal|team manager/i]
];
export function careerArea(title, area) {
  const t = String(title || "");
  for (const [idx, re] of AREAS) if (re.test(t)) return idx;
  for (const [idx, re] of AREAS) if (re.test(String(area || ""))) return idx;
  return null;
}

const INTERN = /\bintern(ship)?s?\b|\bco-?op\b|\bapprentice|\btrainee|\bgraduate (scheme|programme|program)|stagiaire|\bstage\b|alternance|praktik|werkstudent|pr[aá]cticas|est[aá]gi|tirocini/i;
function jobType(title, cell) {
  const s = `${title} ${cell || ""}`;
  if (INTERN.test(s)) return "internship";
  if (/part[- ]?time|seasonal|casual|temporary/i.test(s)) return "part_time";
  if (/full[- ]?time|permanent/i.test(s)) return "full_time";
  return "";
}
function workMode(cell, location) {
  const s = `${cell || ""} ${location || ""}`;
  if (/hybrid/i.test(s)) return "hybrid";
  if (/remote/i.test(s)) return "remote";
  if (/on-?site|in[- ]?office|office-based|field/i.test(s)) return "onsite";
  return "";
}
// "Deadline: 2026-12-14", "Posted 3 Dec 2026", "12/14/2026"… -> { deadline } or { posted } as YYYY-MM-DD.
function dates(cell) {
  const s = String(cell || "");
  if (!s) return {};
  let d = null;
  const iso = s.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (iso) d = `${iso[1]}-${iso[2]}-${iso[3]}`;
  else {
    const t = Date.parse(s.replace(/^[^\d]*(?=\d)/, ""));
    if (!Number.isNaN(t)) d = new Date(t).toISOString().slice(0, 10);
  }
  if (!d) return {};
  return /posted|published|added/i.test(s) ? { posted: d } : { deadline: d };
}

// Clearly a sports job, from the title, employer or the sheet's own sector label (same idea as lib/jobs.js).
const SPORTY = /(?<![\p{L}])(sports?|athlet\p{L}*|league|stadium|arena|esports|football|soccer|basketball|baseball|hockey|tennis|golf|rugby|cricket|motorsport|formula ?1|f1|racing|cycling|olympic\p{L}*|paralympic|fifa|uefa|nfl|nba|mlb|nhl|mls|ncaa|wnba|nwsl|club|federation|ticketing|fan\p{L}*|scouting|betting|gaming|fitness|deport\p{L}*|futbol|fútbol|fu[sß]ball|calcio)(?![\p{L}])/iu;
const NOT_CAREER = /(?<![\p{L}])(cleaner|cleaning|janitor\p{L}*|housekeep\p{L}*|custodian)/iu;

// ---------- 4. Is the link still alive? ----------

// true = the page opened, false = it's gone (404/410), null = couldn't tell (login walls, bot blocks, slow sites).
async function linkAlive(url) {
  try {
    const res = await fetch(url, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(7000),
      headers: { "user-agent": "Mozilla/5.0 (compatible; TheAssistLinkCheck/1.0; +https://theassist.vercel.app)" } });
    res.body?.cancel().catch(() => {});
    if (res.status === 404 || res.status === 410) return false;
    if (res.ok) return true;
    return null;
  } catch {
    return null;
  }
}
async function checkAll(jobs, budgetMs = 35000) {
  const end = Date.now() + budgetMs;
  let i = 0;
  const worker = async () => {
    while (i < jobs.length) {
      const j = jobs[i++];
      j.link_ok = Date.now() < end ? await linkAlive(j.posting_url) : null;
    }
  };
  await Promise.all(Array.from({ length: 16 }, worker));
}

// ---------- 5. The whole import ----------

// Reads the sheet, organises each job, drops repeats, closed and dead ones, and adds the rest.
// supabase must be the signed-in owner's client (the database itself refuses anyone else).
// existingKeys: job keys of postings already in the app from the live job feeds.
export async function importSheet(link, supabase, existingKeys = new Set()) {
  const where = sheetCsvUrl(link);
  if (!where) return { error: "link" };
  let text;
  try {
    const get = (url) => fetch(url, { redirect: "follow", signal: AbortSignal.timeout(20000), cache: "no-store" });
    let res = await get(where.csv);
    // A tab number (gid) the sheet doesn't have gets a 400 from Google: fall back to the sheet's first tab.
    if (res.status === 400 && /[?&]gid=/.test(where.csv)) res = await get(where.csv.replace(/&gid=\d+/, ""));
    if (!res.ok) return { error: res.status === 404 ? "missing" : "private" };
    if (!/text\/csv/i.test(res.headers.get("content-type") || "")) return { error: "private" }; // a sign-in page
    text = await res.text();
  } catch {
    return { error: "down" };
  }
  if (text.length > 8_000_000) return { error: "big" };
  const rows = parseCsv(text);
  const map = mapByNames(rows) || (await mapWithAi(rows).catch(() => null));
  if (!map) return { error: "columns" };

  // A day of slack, so a deadline of "today" anywhere in the world still counts as open.
  const today = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  // A sheet where almost every row is clearly sports is a sports-jobs sheet: keep its other rows too (e.g.
  // "Broadcaster / Streamer | DAZN" has no sports word, but sits in a sports sheet).
  const body = rows.slice(map.header + 1).filter((r) => r[map.title] && r[map.company]);
  const areaOf = (r) => (map.area || []).map((i) => r[i]).filter(Boolean).join(" · ");
  const sportyShare = body.length ? body.filter((r) => SPORTY.test(`${r[map.title]} ${r[map.company]} ${areaOf(r)}`)).length / body.length : 0;
  const sportsSheet = body.length >= 10 && sportyShare >= 0.8;
  const counts = { rows: 0, added: 0, already: 0, noLink: 0, notSports: 0, closed: 0, dead: 0, unchecked: 0 };
  const seen = new Set();
  const fresh = [];
  for (const r of rows.slice(map.header + 1)) {
    if (!r.some(Boolean)) continue;
    const title = r[map.title] || "", company = r[map.company] || "";
    if (!title || !company) continue;
    counts.rows++;
    const url = r[map.url];
    if (!isUrl(url)) { counts.noLink++; continue; }
    const location = map.location !== undefined ? r[map.location] || "" : "";
    const area = areaOf(r).slice(0, 200);
    if (NOT_CAREER.test(title) || (!sportsSheet && !SPORTY.test(`${title} ${company} ${area}`))) { counts.notSports++; continue; }
    const d = map.date !== undefined ? dates(r[map.date]) : {};
    if (d.deadline && d.deadline < today) { counts.closed++; continue; }
    const job = {
      title: title.slice(0, 200), company: company.slice(0, 160), location: location.slice(0, 200),
      country: locationCountry(location) || "", work_mode: workMode(map.work_mode !== undefined ? r[map.work_mode] : "", location),
      job_type: jobType(title, map.job_type !== undefined ? r[map.job_type] : ""), career_idx: careerArea(title, area), area,
      posting_url: url.slice(0, 600), deadline: d.deadline || null, posted: d.posted || null, sheet_id: where.id
    };
    job.job_key = jobKey(url);
    job.match_key = matchKey(job);
    if (!job.job_key) { counts.noLink++; continue; }
    // A repeat inside this sheet, or a posting the live job feeds already show.
    if (seen.has(job.job_key) || seen.has(job.match_key) || existingKeys.has(job.job_key) || existingKeys.has(job.match_key)) { counts.already++; continue; }
    seen.add(job.job_key); seen.add(job.match_key);
    fresh.push(job);
  }

  // Already imported from an earlier sheet (or this one before): skip without opening the links again.
  let stored = new Set();
  for (let i = 0; i < fresh.length; i += 500) {
    const keys = fresh.slice(i, i + 500).flatMap((j) => [j.job_key, j.match_key]);
    const { data, error } = await supabase.rpc("sheet_job_keys", { keys });
    if (error) return { error: /owner only|permission|function/i.test(error.message) ? "owner" : "db" };
    (data || []).forEach((k) => stored.add(typeof k === "string" ? k : Object.values(k)[0]));
  }
  const toAdd = fresh.filter((j) => !stored.has(j.job_key) && !stored.has(j.match_key));
  counts.already += fresh.length - toAdd.length;

  await checkAll(toAdd);
  const live = toAdd.filter((j) => j.link_ok !== false);
  counts.dead = toAdd.length - live.length;
  counts.unchecked = live.filter((j) => j.link_ok === null).length;

  for (let i = 0; i < live.length; i += 200) {
    const { data, error } = await supabase.rpc("add_sheet_jobs", { rows: live.slice(i, i + 200) });
    if (error) return { error: /owner only/i.test(error.message) ? "owner" : "db", counts };
    counts.added += data || 0;
  }
  // Anything the database refused as a repeat (e.g. added by another import a moment ago).
  counts.already += live.length - counts.added;
  return { counts, mappedBy: mapByNames(rows) ? "names" : "ai" };
}

// ---------- 6. Reading them back for the Jobs tab ----------

// Open sheet jobs (not expired, deadline not passed). Empty until supabase/019_sheet_jobs.sql has been run.
export const openSheetJobs = cache(async () => {
  try {
    const supabase = plainClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, { auth: { persistSession: false } });
    const { data, error } = await supabase.rpc("open_sheet_jobs");
    return error || !data ? [] : data;
  } catch {
    return [];
  }
});
