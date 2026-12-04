import { CAREER_PATHS } from "./careers";
import { itemPaths } from "./work-tags";
import { PATH_TO_CATS, ASSESSMENT_BY_ID } from "./assessments";

// Plan steps the user's existing proof already covers count as done, so the plan never asks for something they
// have already shown (reported 3 Dec 2026). Nothing is saved: it's worked out each time from the proof itself,
// so it stays right when proof is added or removed.
// - "Get skill X" steps: done when X is in their skills (ticked, or found in an achievement line).
// - The path's next step: done when there is proof for this career: an achievement line using one of its
//   skills, a submitted skill task in one of its categories, or a portfolio item.
// - "Apply to one … opening": stays manual (the app can't see applications made elsewhere).
// Returns the steps with done = true and `by` (what proved it; "" = their skills list) on auto-done ones.
export function stepsWithProof(steps, idx, { eff, items = [], attempts = [] } = {}) {
  const path = CAREER_PATHS[idx];
  if (!path || !Array.isArray(steps)) return steps || [];
  const evidence = (eff && eff.evidence) || {};
  const skills = new Set((eff && eff.skills) || []);
  const line = path.tags.map((tag) => evidence[tag]).find(Boolean);
  const task = attempts.filter((a) => a.submitted_at).map((a) => ASSESSMENT_BY_ID[a.task_id])
    .find((tk) => tk && (PATH_TO_CATS[idx] || []).includes(tk.cat));
  const item = items.find((i) => itemPaths(i).includes(idx)); // only work that fits this path
  const itemName = item && (item.title || item.file_name || item.ref_name || item.url);
  const pathProof = line || (task && task.title) || itemName || "";
  return steps.map((s) => {
    if (s.done) return s;
    if (s.tag && skills.has(s.tag)) return { ...s, done: true, auto: true, by: evidence[s.tag] || "" };
    if (s.kind === "next" && pathProof) return { ...s, done: true, auto: true, by: pathProof };
    return s;
  });
}
