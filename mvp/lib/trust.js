import { lookup } from "node:dns/promises";
import net from "node:net";

// Trust helpers (supabase/013_trust.sql has the database side).

// Free email providers. A confirmation from one is labelled "personal email"; an employer must post a role
// from a work email, not one of these. Keep in step with is_personal_email_domain() in 013_trust.sql.
const PERSONAL = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.co.uk", "ymail.com", "hotmail.com", "hotmail.co.uk", "outlook.com",
  "live.com", "msn.com", "icloud.com", "me.com", "mac.com", "aol.com", "proton.me", "protonmail.com", "gmx.com", "gmx.de",
  "gmx.net", "mail.com", "yandex.com", "yandex.ru", "qq.com", "163.com", "126.com", "zoho.com", "web.de", "libero.it",
  "orange.fr", "free.fr", "wanadoo.fr", "laposte.net", "t-online.de", "btinternet.com", "sky.com", "virginmedia.com",
  "comcast.net", "att.net", "verizon.net", "sbcglobal.net", "bellsouth.net", "rediffmail.com", "naver.com", "yahoo.co.jp"
]);

export const emailDomain = (email) => String(email || "").trim().toLowerCase().split("@")[1] || "";
export function isPersonalDomain(domain) {
  const d = String(domain || "").toLowerCase();
  return PERSONAL.has(d) || /^(yahoo|hotmail|outlook)\./.test(d);
}

// Private and local addresses the server must never fetch (so a "link" can't be used to reach internal systems).
function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || a >= 224;
  }
  const v = ip.toLowerCase();
  return v === "::1" || v === "::" || v.startsWith("fc") || v.startsWith("fd") || v.startsWith("fe80") || v.startsWith("::ffff:");
}

async function safeUrl(raw) {
  let u;
  try { u = new URL(raw); } catch { return null; }
  if (!["http:", "https:"].includes(u.protocol) || u.username || u.password) return null;
  const host = u.hostname.toLowerCase();
  if (!host.includes(".") || host === "localhost" || host.endsWith(".local") || host.endsWith(".internal") || net.isIP(host)) return null;
  try {
    const addrs = await lookup(host, { all: true });
    if (!addrs.length || addrs.some((a) => isPrivateIp(a.address))) return null;
  } catch { return null; }
  return u;
}

// Fetches a public page (following up to 3 redirects, each checked) and says whether `code` appears in it.
// Reads at most 3 MB and gives up after 8 seconds. Returns "found", "missing" or "unreachable".
export async function pageContains(url, code) {
  let current = url;
  for (let hop = 0; hop < 4; hop++) {
    const u = await safeUrl(current);
    if (!u) return "unreachable";
    let res;
    try {
      res = await fetch(u, {
        redirect: "manual",
        signal: AbortSignal.timeout(8000),
        headers: { "user-agent": "Mozilla/5.0 (compatible; TheAssistLinkCheck/1.0)", accept: "text/html,*/*" }
      });
    } catch { return "unreachable"; }
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      current = new URL(res.headers.get("location"), u).toString();
      continue;
    }
    if (!res.ok || !res.body) return "unreachable";
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let text = "";
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      text += decoder.decode(value, { stream: true });
      if (text.includes(code)) { reader.cancel().catch(() => {}); return "found"; }
      if (size > 3 * 1024 * 1024) { reader.cancel().catch(() => {}); break; }
    }
    return text.includes(code) ? "found" : "missing";
  }
  return "unreachable";
}

// ---- "Name found on this page" (supabase/015_name_check.sql) ----------------------------------------------

// Sites where the owner can type anything themselves (profiles, blogs, video channels, their own documents,
// wikis anyone can edit).
// Finding their name there proves nothing, so the name check is refused; the owner-code check above still works.
const SELF_HOSTS = [
  "instagram.com", "tiktok.com", "x.com", "twitter.com", "facebook.com", "fb.com", "linkedin.com", "youtube.com", "youtu.be",
  "threads.net", "bsky.app", "reddit.com", "twitch.tv", "vimeo.com", "medium.com", "substack.com", "wordpress.com", "blogspot.com",
  "wixsite.com", "squarespace.com", "weebly.com", "carrd.co", "linktr.ee", "notion.site", "github.io", "github.com", "behance.net",
  "dribbble.com", "wikipedia.org", "wikimedia.org", "fandom.com", "sites.google.com", "docs.google.com", "drive.google.com", "dropbox.com", "canva.com", "canva.site", "about.me"
];
export function hostOf(url) {
  try { return new URL(url).hostname.toLowerCase().replace(/^www\./, ""); } catch { return ""; }
}
export function isSelfHost(url) {
  const h = hostOf(url);
  return !h || SELF_HOSTS.some((s) => h === s || h.endsWith("." + s));
}

// Lower case, accents removed, anything that isn't a letter or digit turned into one space.
export function normalizeText(s) {
  return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
// The page as plain words: styles and tags removed, common HTML entities decoded. Script contents are kept on
// purpose: many team sites ship their staff lists as data inside a script and fill the page in later.
export function htmlToText(html) {
  return String(html || "")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ").replace(/&amp;/gi, "&").replace(/&#39;|&apos;|&rsquo;/gi, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
}
// A full name has at least two words of two or more letters ("Maya R." is not enough).
export function isFullName(name) {
  const w = normalizeText(name).split(" ").filter(Boolean);
  return w.length >= 2 && w.filter((x) => x.length >= 2).length >= 2;
}
// True when the full name appears as whole words, in order ("Maya Rivera") or as "Rivera, Maya".
export function textHasName(text, name) {
  const words = normalizeText(name).split(" ").filter(Boolean);
  if (words.length < 2) return false;
  const hay = " " + normalizeText(text) + " ";
  const inOrder = " " + words.join(" ") + " ";
  const lastFirst = " " + [words[words.length - 1], ...words.slice(0, -1)].join(" ") + " ";
  return hay.includes(inOrder) || hay.includes(lastFirst);
}

// Fetches a public page with the same safety rules as pageContains (no private addresses, checked redirects,
// at most 3 MB, 8 seconds) and says whether the full name is on it: "found", "missing" or "unreachable".
// Pages that fetch names later from elsewhere come back "missing", so the app never calls a miss "false".
export async function pageHasName(url, name) {
  let current = url;
  for (let hop = 0; hop < 4; hop++) {
    const u = await safeUrl(current);
    if (!u) return "unreachable";
    let res;
    try {
      res = await fetch(u, {
        redirect: "manual",
        signal: AbortSignal.timeout(8000),
        headers: { "user-agent": "Mozilla/5.0 (compatible; TheAssistLinkCheck/1.0)", accept: "text/html,*/*" }
      });
    } catch { return "unreachable"; }
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      current = new URL(res.headers.get("location"), u).toString();
      continue;
    }
    if (!res.ok || !res.body) return "unreachable";
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let html = "";
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      html += decoder.decode(value, { stream: true });
      if (size > 3 * 1024 * 1024) { reader.cancel().catch(() => {}); break; }
    }
    return textHasName(htmlToText(html), name) ? "found" : "missing";
  }
  return "unreachable";
}

// A public page's title and short description (for links found in a resume, so they get a real name and can be
// matched to a career path). Same safety rules as above; reads at most 300 KB and gives up after 5 seconds.
// Returns { title, description }; empty strings when the page can't be read.
const decodeHtml = (s) => String(s || "").replace(/&(#x?[0-9a-f]+|amp|lt|gt|quot|apos|#39);/gi, (m, e) => {
  const k = e.toLowerCase();
  if (k[0] === "#") return String.fromCodePoint(k[1] === "x" ? parseInt(k.slice(2), 16) : Number(k.slice(1)));
  return { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[k] || m;
}).replace(/\s+/g, " ").trim();
export async function pageMeta(url) {
  const none = { title: "", description: "" };
  let current = url;
  for (let hop = 0; hop < 4; hop++) {
    const u = await safeUrl(current);
    if (!u) return none;
    let res;
    try {
      res = await fetch(u, { redirect: "manual", signal: AbortSignal.timeout(5000), headers: { "user-agent": "Mozilla/5.0 (compatible; TheAssistLinkCheck/1.0)", accept: "text/html,*/*" } });
    } catch { return none; }
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) { current = new URL(res.headers.get("location"), u).toString(); continue; }
    if (!res.ok || !res.body || !/html/i.test(res.headers.get("content-type") || "")) return none;
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let html = "";
    try {
      while (html.length < 300000) { const { done, value } = await reader.read(); if (done) break; html += decoder.decode(value, { stream: true }); if (/<\/head>/i.test(html)) break; }
    } catch {}
    reader.cancel().catch(() => {});
    const meta = (name) => (html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${name}["'][^>]*content=["']([^"']*)["']`, "i")) || html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${name}["']`, "i")) || [])[1];
    const title = decodeHtml(meta("og:title") || (html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1]).slice(0, 120);
    // Robot checks, error and sign-in pages say nothing about the work: use no title rather than theirs.
    if (/^(client challenge|just a moment|attention required|access denied|security check|are you a robot|page not found|not found|404|403|error|sign in|log in|login|verify you are human)\b/i.test(title)) return none;
    const description = decodeHtml(meta("og:description") || meta("description")).slice(0, 200);
    return { title, description };
  }
  return none;
}

// Fetches a public page's first `max` bytes as text (same safety checks as pageContains). null if unreachable.
// Used to fill in a job's title and company from its link (lib/job-link.js, 8 Dec 2026).
export async function fetchPublicText(url, max = 600 * 1024) {
  let current = url;
  for (let hop = 0; hop < 4; hop++) {
    const u = await safeUrl(current);
    if (!u) return null;
    let res;
    try {
      res = await fetch(u, { redirect: "manual", signal: AbortSignal.timeout(6000), headers: { "user-agent": "Mozilla/5.0 (compatible; TheAssistJobLink/1.0)", accept: "text/html,*/*" } });
    } catch { return null; }
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) { current = new URL(res.headers.get("location"), u).toString(); continue; }
    if (!res.ok || !res.body) return null;
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let text = "", size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      text += decoder.decode(value, { stream: true });
      if (size > max) { reader.cancel().catch(() => {}); break; }
    }
    return text;
  }
  return null;
}
