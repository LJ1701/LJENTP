// Guesses a career level from resume text, without AI (1 Dec 2026). Two signals:
//  1. Job titles: Chief / VP / Director / Head of / GM / Commissioner / Athletic Director → executive;
//     Manager / Senior / Lead / Head coach / Coordinator of a department → experienced.
//     "Assistant …", "Associate …", "Intern" in front of a title lowers it one step.
//  2. Years of work: date ranges ("2016 – 2021", "Mar 2019 - Present") added up, overlaps counted once,
//     school, internship and volunteer lines skipped.
// Result: executive if an executive title, or 12+ years with a manager title; experienced if a manager title
// or 3+ years; otherwise entry. It's a suggestion: the user can always change "Your level" before saving.

const EXEC = /\b(chief\s+\w+\s+officer|c[eofmrt]o|president|vice[\s-]president|vp|svp|evp|director|head\s+of|general\s+manager|gm|commissioner|athletic\s+director|managing\s+director|partner|owner|founder)\b/i;
const SENIOR = /\b(manager|senior(?!\s+(year|season|night|day|class|game|captain|prom|high|varsity|team|athlete))|sr\.?|lead|head\s+coach|principal|supervisor|team\s+lead|coordinator\s+of)\b/i;
// Lines about playing ("team captain senior year", "varsity", "all-conference") are sport, not job titles.
const PLAYING = /\b(played|varsity|captain|all-conference|all-state|starter|jv|mvp)\b/i;
const JUNIOR = /\b(assistant|asst\.?|associate|intern|internship|trainee|junior|jr\.?|volunteer|student|graduate\s+assistant)\b/i;
// Degree lines (not jobs at a school: a high-school Athletic Director or a college coach is real work).
const SCHOOL = /\b(bachelor|master'?s|b\.a\.|b\.sc?\.|m\.sc?\.|mba|ph\.?d|degree|diploma|gpa|class\s+of|student|club\s+team|intramural)\b/i;
const DEGREE = /\b(BA|BS|BSc|MA|MS|MSc|BBA|BEd)\b/; // capitals only, so "ma" or "ms" in a sentence doesn't count
// Internships, volunteering and school don't add to years of work.
const NOT_WORK = /\b(intern|internship|volunteer|volunteering|student|trainee)\b/i;
// "Founder" or "president" of a student club is not C-level, so those lines don't count as titles.

const MONTHS = "jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec";
const DATE = `(?:(?:${MONTHS})[a-z]*\\.?\\s+)?(?:\\d{1,2}\\/)?(19[6-9]\\d|20[0-4]\\d)`;
const RANGE = new RegExp(`${DATE}\\s*(?:-|–|—|to|until)\\s*(?:${DATE}|(present|current|now|today))`, "gi");

function years(text, nowYear) {
  const spans = [];
  for (const line of text.split(/\n/)) {
    if (SCHOOL.test(line) || DEGREE.test(line) || NOT_WORK.test(line)) continue;
    for (const m of line.matchAll(RANGE)) {
      const from = Number(m[1]);
      const to = m[3] ? nowYear : Number(m[2]);
      if (to >= from && to <= nowYear && to - from <= 45) spans.push([from, to === from ? to + 0.5 : to]);
    }
  }
  spans.sort((a, b) => a[0] - b[0]);
  let total = 0, end = -Infinity;
  for (const [a, b] of spans) {
    if (b <= end) continue;
    total += b - Math.max(a, end);
    end = b;
  }
  return Math.round(total);
}

// Returns { level: "entry" | "experienced" | "executive", years, title, reason } — reason is a short English
// key the UI translates ("title", "years", "titleYears", "none").
export function detectLevel(text, nowYear = new Date().getFullYear()) {
  const lines = String(text || "").split(/\n|•|▪|●/).map((l) => l.trim()).filter((l) => l && l.length <= 160);
  let best = 0, title = "";
  for (const l of lines) {
    let rank = EXEC.test(l) ? 2 : SENIOR.test(l) ? 1 : 0;
    if (rank && JUNIOR.test(l)) rank -= 1;
    if (SCHOOL.test(l) || DEGREE.test(l) || PLAYING.test(l)) rank = 0; // a student club or playing role isn't a work title
    if (rank > best) { best = rank; title = (l.match(EXEC) || l.match(SENIOR) || [""])[0]; }
  }
  const y = years(String(text || ""), nowYear);
  let level = "entry", reason = "none";
  if (best === 2) { level = "executive"; reason = "title"; }
  else if (best === 1 && y >= 12) { level = "executive"; reason = "titleYears"; }
  else if (best === 1) { level = "experienced"; reason = "title"; }
  else if (y >= 3) { level = "experienced"; reason = "years"; }
  return { level, years: y, title, reason };
}
