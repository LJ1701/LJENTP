// How many AI credits each AI action uses (5 Dec 2026), in line with what each costs in Gemini fees.
// Kept apart from lib/billing.js (server only) so buttons in the browser can show the cost too.
export const CREDIT_COST = {
  coach: 1,              // a Goldie AI answer
  resume_read: 1,        // reading a PDF or photo resume
  resume_bullets: 1,
  tailor_application: 3, // bullets + cover letter for one job (a long answer)
  recruiter_check: 2,    // Pro only: an AI recruiter reads the tailored application
  interview_feedback: 1, // Pro only: feedback on one practice interview answer
  proof_review: 2,       // Goldie reviews the whole proof page from 3 viewpoints (one call)
  skill_feedback: { entry: 2, experienced: 3, executive: 5 } // longer tasks, longer feedback
};
export const skillCost = (level) => CREDIT_COST.skill_feedback[level] || CREDIT_COST.skill_feedback.entry;
