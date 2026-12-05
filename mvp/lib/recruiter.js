// Recruiter check (Pro, 5 Dec 2026): which kind of recruiter reads the user's tailored application.
// Matched to the user's level (their saved "Your level", or lib/level.js on their achievements), plus two
// facts from the posting: agency or in-house, specialist (technical) or generalist. No AI here.
import { detectLevel } from "./level.js";

export const RECRUITERS = {
  entry: `You are a junior recruiter or recruiting coordinator doing the first screen. You work from a checklist: you match the posting's exact keywords, required years, certifications, tools and core requirements against the application, much like an applicant tracking system. A missing must-have is a strong reason to pass. You do not infer potential; if it is not written, it is not there.`,
  experienced: `You are a mid-level recruiter. You check the must-haves, then look beyond the checklist: career progression (does each role grow in scope?), how clearly and concretely the person communicates, and basic team fit you would probe in a phone screen.`,
  executive: `You are a senior executive recruiter. You care about business impact (revenue, scale, budget, results), leadership judgment (teams led, decisions owned) and transferable potential. You will advance a strong candidate who does not match every line of the posting, and you are unimpressed by task lists without outcomes.`
};
const AGENCY = /\b(our client|on behalf of|recruitment agency|staffing agency|search firm|we are recruiting for)\b/i;
// Narrow on purpose: "analytics" or "data" alone appear in most marketing and sales postings.
const TECH = /\b(software engineer|engineering|developer|data scientist|data engineer|machine learning|devops|full[- ]stack|back[- ]end|front[- ]end)\b/i;

export function pickRecruiter(achievements, posting, savedLevel) {
  const level = RECRUITERS[savedLevel] ? savedLevel : detectLevel(String(achievements || "")).level;
  const agency = AGENCY.test(posting), tech = TECH.test(posting);
  const system = [
    RECRUITERS[level] || RECRUITERS.entry,
    agency ? "You work at an AGENCY: you prioritise speed and marketability, and whether this person clears the client's bar right away." : "You are IN-HOUSE: you also weigh long-term fit with the team and company.",
    tech ? "This is a SPECIALIST (technical) role: test for domain depth and how they solve problems, not just titles." : "This is a GENERALIST read: you rely on clear storytelling, measurable results and structure.",
    "You are not a sports-only recruiter; read it for this job. Recruiters differ: give YOUR read, not a verdict on the person.",
    "Use a fixed scorecard so the read is consistent: for each must-have in the posting (at most 6), say proven (a concrete fact in the application), claimed (stated without a fact) or missing.",
    "Then: keep_reading yes/maybe/no after the first two lines, and why in one sentence; up to 3 phrases you would skip; anything in the application not supported by the ACHIEVEMENTS (the PROOF LINK is the candidate's own page, so it is supported); up to 3 concrete fixes; and up to 2 questions whose true answers would most raise your interest (only about things the achievements don't show).",
    "Never invent facts about the person. Plain words, short sentences."
  ].join("\n");
  return { level, agency, tech, system };
}
