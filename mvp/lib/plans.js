// Prices (owner, 8 Dec 2026). Kept apart from lib/billing.js (server only) so browser components can show them.
// Change a price here; Stripe checkout uses these amounts directly.
export const PLANS = {
  pack: { cents: 800, days: null },     // $8 for 15 credits (8 Dec 2026; was $5)
  pro: { cents: 3500, days: null },      // $35 a month (8 Dec 2026; was $30)
  student: { cents: 1200, days: null },  // $12 a month while a student (studentActive), else back to $35
  quarter: { cents: 9000, days: 92 },    // $90 for a 3-month search
  year: { cents: 33000, days: 366 }      // $330 for a year
};
