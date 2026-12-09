import "server-only";
import { fetchPublicText } from "./trust";

// Paste a job link, get its title and company (8 Dec 2026). Reads the posting's own data in this order:
// schema.org JobPosting (most job boards and hiring systems publish it for Google Jobs), then the page's
// share tags, then its <title>. Some sites (LinkedIn especially) block this; then the user types it in.
const decode = (s) => String(s || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/\s+/g, " ").trim();
const meta = (html, prop) => {
  const m = html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]*content=["']([^"']*)["']`, "i")) || html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${prop}["']`, "i"));
  return m ? decode(m[1]) : "";
};
function jobPosting(html) {
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(m[1]);
      const list = [].concat(data["@graph"] || data);
      const job = list.find((x) => x && [].concat(x["@type"]).includes("JobPosting"));
      if (job) return { title: decode(job.title), company: decode(job.hiringOrganization?.name || "") };
    } catch { /* not valid JSON: try the next block */ }
  }
  return null;
}

export async function readJobLink(url) {
  const html = await fetchPublicText(url);
  if (!html) return null;
  const job = jobPosting(html);
  if (job?.title) return { title: job.title.slice(0, 200), company: job.company.slice(0, 120) };
  let title = meta(html, "og:title") || decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]);
  let company = meta(html, "og:site_name");
  // "Job title - Company | Board" style titles: keep the first part as the title, the second as the company.
  const parts = title.split(/\s+[|–—-]\s+/);
  if (parts.length > 1) { title = parts[0]; if (!company || company === parts[parts.length - 1]) company = parts[1]; }
  // "FanDuel Careers - Join the Winning Team" -> "FanDuel"
  company = company.split(/\s+[|–—:-]\s+/)[0].replace(/\s+(careers?|jobs)$/i, "").trim();
  return title ? { title: title.slice(0, 200), company: company.slice(0, 120) } : null;
}
