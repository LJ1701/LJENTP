// Connects the user's own work (portfolio items, links found in their resume) to skills and career paths,
// with no AI: the same keyword tables used for achievements (lib/detect.js), plus what kind of site a link is on
// (a YouTube link is video work, a Behance link is design work). Runs in the browser and on the server.
import { detectSkills, detectInterests } from "./detect";
import { CAREER_PATHS, SKILLS } from "./careers";

// What a link's website says about the work on it. Only well-known sites; anything else is judged by its words.
const HOST_TAGS = [
  [/(^|\.)(youtube\.com|youtu\.be|vimeo\.com)$/, ["video editing", "content creation"]],
  [/(^|\.)tiktok\.com$/, ["video editing", "social media", "content creation"]],
  [/(^|\.)(instagram\.com|threads\.net)$/, ["social media", "content creation"]],
  [/(^|\.)(x\.com|twitter\.com|bsky\.app|facebook\.com)$/, ["social media"]],
  [/(^|\.)(behance\.net|dribbble\.com|myportfolio\.com|canva\.site|flickr\.com|500px\.com|smugmug\.com)$/, ["photography / design"]],
  [/(^|\.)hudl\.com$/, ["video editing", "scouting & analytics"]],
  [/(^|\.)(github\.com|github\.io|kaggle\.com|public\.tableau\.com|observablehq\.com)$/, ["data & analytics"]],
  [/(^|\.)(medium\.com|substack\.com|wordpress\.com|blogspot\.com|muckrack\.com|ghost\.io)$/, ["writing", "journalism & broadcasting"]],
  [/(^|\.)(spotify\.com|podcasts\.apple\.com|anchor\.fm|soundcloud\.com|podbean\.com|buzzsprout\.com|twitch\.tv)$/, ["broadcasting / on-camera"]]
];

export function hostName(url) {
  try { return new URL(url).hostname.toLowerCase().replace(/^www\./, ""); } catch { return ""; }
}

// The words of a link: "youtube.com/@sam/highlight-reel" → "youtube com sam highlight reel".
const urlWords = (url) => String(url || "").replace(/^https?:\/\//i, "").replace(/[/._\-?=&#@+%]+/g, " ");

// Skills and interests one piece of work shows, each with the words that showed it (shown to the user).
export function itemTags(item) {
  const i = item || {};
  if (i.kind === "reference") return {};
  const name = i.title || i.file_name || hostName(i.url) || "";
  const text = [i.title, i.description, i.achievement, i.file_name, urlWords(i.url)].filter(Boolean).join("\n");
  const found = { ...detectInterests(text), ...detectSkills(text) };
  const host = hostName(i.url);
  for (const [re, tags] of HOST_TAGS) if (re.test(host)) for (const tag of tags) found[tag] = found[tag] || name;
  // Show the item's name as the evidence, not the line of text it was found in.
  return Object.fromEntries(Object.keys(found).map((tag) => [tag, name]));
}

// Career paths (indexes into CAREER_PATHS) one piece of work counts for.
export function itemPaths(item) {
  const tags = Object.keys(itemTags(item));
  if (!tags.length) return [];
  return CAREER_PATHS.map((p, idx) => (p.tags.some((t) => tags.includes(t)) ? idx : -1)).filter((idx) => idx >= 0);
}

// Skills and interests from all of the user's work: { skills: [...], interests: [...], evidence: {tag: item name} }.
export function workTags(items) {
  const evidence = {};
  for (const item of items || []) for (const [tag, name] of Object.entries(itemTags(item))) evidence[tag] = evidence[tag] || name;
  const tags = Object.keys(evidence);
  return { skills: tags.filter((t) => SKILLS[t]), interests: tags.filter((t) => !SKILLS[t]), evidence };
}

// A readable name for a link whose page has no title of its own: "YouTube video", else the site's address.
const SITE_NAMES = [
  [/(^|\.)(youtube\.com|youtu\.be)$/, "YouTube video"], [/(^|\.)vimeo\.com$/, "Vimeo video"], [/(^|\.)tiktok\.com$/, "TikTok"],
  [/(^|\.)instagram\.com$/, "Instagram"], [/(^|\.)behance\.net$/, "Behance portfolio"], [/(^|\.)dribbble\.com$/, "Dribbble portfolio"],
  [/(^|\.)github\.(com|io)$/, "GitHub"], [/(^|\.)hudl\.com$/, "Hudl"], [/(^|\.)slideshare\.net$/, "SlideShare presentation"],
  [/(^|\.)substack\.com$/, "Substack"], [/(^|\.)medium\.com$/, "Medium article"], [/(^|\.)linkedin\.com$/, "LinkedIn post"]
];
export function linkName(url) {
  const host = hostName(url);
  const hit = SITE_NAMES.find(([re]) => re.test(host));
  return hit ? hit[1] : host || url;
}

// ---- Links in a resume -------------------------------------------------------------------------------------

// Sites that are never "work": email, the user's LinkedIn profile itself, The Assist, URL shorteners for mail.
const SKIP_HOST = /(^|\.)(gmail\.com|outlook\.com|hotmail\.com|yahoo\.com|icloud\.com|theassist\.vercel\.app|ljsportmind-mvp\.vercel\.app|mailto)$/;
const KNOWN_HOST = /(^|\.)(youtube\.com|youtu\.be|vimeo\.com|tiktok\.com|instagram\.com|x\.com|twitter\.com|behance\.net|dribbble\.com|myportfolio\.com|canva\.site|hudl\.com|github\.com|github\.io|kaggle\.com|medium\.com|substack\.com|wordpress\.com|blogspot\.com|muckrack\.com|linktr\.ee|carrd\.co|wixsite\.com|squarespace\.com|notion\.site|sites\.google\.com|drive\.google\.com|docs\.google\.com|issuu\.com|flickr\.com|spotify\.com|anchor\.fm|soundcloud\.com|twitch\.tv|about\.me)$/;

// Cleans one link: adds https://, drops tracking bits and trailing punctuation. "" if it isn't a work link.
export function cleanLink(raw) {
  let s = String(raw || "").trim().replace(/[)\].,;:'"»”’>]+$/, "");
  if (!s || /^(mailto|tel):/i.test(s)) return "";
  if (!/^https?:\/\//i.test(s)) s = `https://${s}`;
  let u;
  try { u = new URL(s); } catch { return ""; }
  const host = u.hostname.toLowerCase().replace(/^www\./, "");
  if (!host.includes(".") || SKIP_HOST.test(host)) return "";
  // A LinkedIn profile is the resume itself, not a piece of work (a LinkedIn post or article still counts).
  if (/(^|\.)linkedin\.com$/.test(host) && !/^\/(posts|pulse|feed)\//.test(u.pathname)) return "";
  for (const k of [...u.searchParams.keys()]) if (/^(utm_|fbclid|gclid|si$|igsh)/i.test(k)) u.searchParams.delete(k);
  u.hash = "";
  return u.toString().replace(/\/$/, "").slice(0, 300);
}

// Same link? Compares without "www.", "http(s)://" and a trailing slash.
export const linkKey = (url) => String(url || "").toLowerCase().replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "");

// Every work link in a resume's text (plus links the server pulled out of the file itself), no repeats, at most 10.
export function findLinks(text, extra = []) {
  const src = String(text || "").replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, " "); // email addresses are never links
  const found = [
    ...extra,
    ...(src.match(/https?:\/\/[^\s<>"'()]+/gi) || []),
    ...(src.match(/(?<![\w@/.])www\.[^\s<>"'()]+/gi) || []),
    // Bare addresses only for well-known sites ("behance.net/sam"), so "U.S." or "Inc." never count.
    ...(src.match(/(?<![\w@/.])[a-z0-9][a-z0-9.-]*\.(com|net|be|me|co|io|site|tv|ee|fm)(\/[^\s<>"'()]*)?/gi) || []).filter((m) => KNOWN_HOST.test(m.split("/")[0].toLowerCase().replace(/^www\./, "")))
  ];
  const out = [];
  const seen = new Set();
  for (const raw of found) {
    const url = cleanLink(raw);
    const key = linkKey(url);
    if (url && !seen.has(key)) { seen.add(key); out.push(url); }
    if (out.length >= 10) break;
  }
  return out;
}
