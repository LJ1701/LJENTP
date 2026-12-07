// Stripe through its plain web API (no extra package). Runs on the server only: it uses STRIPE_SECRET_KEY,
// which the owner adds in Vercel. Price IDs aren't secret; they're the test-mode prices made on 4 Nov 2026.
export const PRICES = {
  pack: process.env.STRIPE_PRICE_PACK || "price_1UYDzGAYt2KEVvH17KpwB3Eq", // old pack (25 answers, then 100 credits), no longer sold: packs are priced inline since 6 Dec 2026
  pro: process.env.STRIPE_PRICE_PRO || "price_1UYE0vAYt2KEVvH1b1FmUP8G"    // old Pro, $9 a month (no longer sold)
};
// Pro plans since 5 Dec 2026 (lib/billing.js PLANS), priced inline so no Stripe price has to be made by hand.
// Anyone already on an older price keeps it until they cancel.
const NAMES = { pack: "The Assist: 15 AI credits", pro: "The Assist Pro (monthly)", student: "The Assist Pro (student, monthly)", quarter: "The Assist Pro: 3-month search", year: "The Assist Pro: 1 year" };
const priceData = (kind, cents) => ({ currency: "usd", unit_amount: cents, product_data: { name: NAMES[kind] }, ...(kind === "pro" || kind === "student" ? { recurring: { interval: "month" } } : {}) });
export const isSubscription = (kind) => kind === "pro" || kind === "student";

export const stripeEnabled = () => !!process.env.STRIPE_SECRET_KEY;
export const testMode = () => String(process.env.STRIPE_SECRET_KEY || "").startsWith("sk_test_");

// Stripe wants form-encoded bodies with nested keys like line_items[0][price].
function encode(obj, prefix = "", out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === "object") encode(v, key, out);
    else out.append(key, String(v));
  }
  return out;
}

async function stripe(method, path, params) {
  const url = `https://api.stripe.com/v1/${path}${method === "GET" && params ? `?${encode(params)}` : ""}`;
  const res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: method === "GET" ? undefined : encode(params || {}),
    cache: "no-store",
    signal: AbortSignal.timeout(15000)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error?.message || `Stripe error ${res.status}`);
  return data;
}

// A Stripe-hosted checkout page for a pack (one payment) or Pro (monthly subscription).
export async function createCheckout({ kind, userId, email, customer, origin, cents, discountCents = 0 }) {
  // Packs bought this month count toward Pro: a one-use coupon for that amount, off the first payment only.
  const coupon = discountCents > 0
    ? await stripe("POST", "coupons", { amount_off: discountCents, currency: "usd", duration: "once", max_redemptions: 1, name: "Credit packs this month" })
    : null;
  return stripe("POST", "checkout/sessions", {
    ...(coupon ? { discounts: { 0: { coupon: coupon.id } } } : {}),
    mode: isSubscription(kind) ? "subscription" : "payment",
    line_items: { 0: { price_data: priceData(kind, cents), quantity: 1 } },
    client_reference_id: userId,
    metadata: { kind, user_id: userId },
    ...(customer ? { customer } : { customer_email: email }),
    ...(!isSubscription(kind) && !customer ? { customer_creation: "always" } : {}),
    success_url: `${origin}/billing/done?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/pricing?canceled=1`
  });
}

export const getCheckout = (id) => stripe("GET", `checkout/sessions/${encodeURIComponent(id)}`, { expand: { 0: "subscription" } });
export const getSubscription = (id) => stripe("GET", `subscriptions/${encodeURIComponent(id)}`);
export const cancelAtPeriodEnd = (id) => stripe("POST", `subscriptions/${encodeURIComponent(id)}`, { cancel_at_period_end: true });
export const resumeSubscription = (id) => stripe("POST", `subscriptions/${encodeURIComponent(id)}`, { cancel_at_period_end: false });

// When the paid month ends. Newer Stripe versions keep it on the subscription item, older ones on the subscription.
export function periodEnd(sub) {
  const t = sub?.current_period_end || sub?.items?.data?.[0]?.current_period_end;
  return t ? new Date(t * 1000).toISOString() : null;
}

// A student who is no longer an active student: the next month onwards is charged the full $30 (no refund or
// extra charge for the month already paid).
export async function switchToFullPrice(subId) {
  const sub = await getSubscription(subId);
  const item = sub?.items?.data?.[0]?.id;
  if (!item) return;
  await stripe("POST", `subscriptions/${encodeURIComponent(subId)}`, {
    items: { 0: { id: item, price_data: { currency: "usd", unit_amount: 3000, recurring: { interval: "month" }, product: sub.items.data[0].price.product } } },
    proration_behavior: "none"
  });
}
