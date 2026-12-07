// Goldie's proof review (7 Dec 2026): turns the user's proof items into the short list Goldie reads.
// Kept apart from lib/gemini.js so the evals can build the same list. What Goldie does NOT get: the names and
// contact details of the people who confirmed (their role and organisation are enough), file contents and
// linked pages. Each item's check status is worked out here, from the database, never by the AI.
const cut = (v, n) => String(v || "").replace(/\s+/g, " ").trim().slice(0, n);

export function checkStatus(it) {
  if (it.kind === "reference") {
    if (it.confirm_status === "confirmed") {
      const by = [cut(it.ref_role, 80), cut(it.ref_org, 80)].filter(Boolean).join(" at ") || "a named person";
      return `CONFIRMED by ${by}${it.confirmer_kind === "work" ? " (from a work email)" : ""}`;
    }
    if (it.confirm_status === "declined") return "the named person DECLINED to confirm";
    return "NOT confirmed yet (a person is named but hasn't confirmed)";
  }
  if (it.kind === "link" && (it.link_verified || it.link_verified_at)) return "link ownership checked (proves the page is theirs, not that the work is good); nobody confirmed the work";
  return "added by the user, NOT checked by anyone";
}

const KIND = { file: "file", link: "link", reference: "work a named person saw", credential: "credential" };

// Returns { text, ids }: numbered lines for the AI, and the item id for each number (1-based).
export function reviewItems(items) {
  const list = (items || []).slice(0, 20);
  const text = list.map((it, i) => {
    const title = cut(it.title || it.file_name || it.url, 120) || "(untitled)";
    const parts = [`[${i + 1}] ${KIND[it.kind] || it.kind}: ${title}`];
    if (it.description) parts.push(`description: ${cut(it.description, 200)}`);
    if (it.achievement) parts.push(`claim it supports: ${cut(it.achievement, 200)}`);
    if (it.kind === "reference" && it.ref_relation) parts.push(`how they know the work: ${cut(it.ref_relation, 100)}`);
    parts.push(`status: ${checkStatus(it)}`);
    return parts.join(" | ");
  }).join("\n");
  return { text, ids: list.map((it) => it.id), kinds: list.map((it) => it.kind), confirmed: list.map((it) => it.kind === "reference" && it.confirm_status === "confirmed") };
}
