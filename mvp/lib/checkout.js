import "server-only";
import { adminClient } from "@/lib/supabase/admin";
import { studentActive, PLANS, packSpend, packDiscount } from "@/lib/billing";
import { createCheckout, stripeEnabled } from "@/lib/stripe";
import { getT } from "@/lib/i18n-server";

// One place that turns "I want Pro / a pack" into a Stripe checkout page (8 Dec 2026). Used by the pricing page
// buttons and by /billing/checkout, the link behind every "Go Pro" and "Buy credits" in the app.
// Guests can buy too (owner, 8 Dec 2026: one click to payment). Stripe asks for their email; the done page then
// asks them to save their Passport so the purchase can't be lost with the browser.
export async function startCheckout(user, asked, origin) {
  const { t } = await getT();
  const m = (key) => t(`billing.${key}`);
  let kind = ["pack", "pro", "quarter", "year"].includes(asked) ? asked : "pack";
  const db = adminClient();
  if (!db || !stripeEnabled()) return { error: m("notOn") };
  const { data: row } = await db.from("billing").select("stripe_customer, pro_until, stripe_subscription, student_verified_at").eq("user_id", user.id).maybeSingle();
  const proNow = row?.pro_until && new Date(row.pro_until) > new Date();
  // A monthly plan can't stack on Pro time already paid for; a pass can (it adds its months on top).
  if (kind === "pro" && proNow) return { error: m("alreadyPro") };
  if (kind !== "pack" && proNow && row?.stripe_subscription) return { error: m("cancelFirst") };
  if (kind === "pro" && studentActive(user, row)) kind = "student";
  const discountCents = kind === "pack" ? 0 : packDiscount(await packSpend(user.id), kind);
  try {
    const session = await createCheckout({ kind, userId: user.id, email: user.is_anonymous ? undefined : user.email, customer: row?.stripe_customer, origin, cents: PLANS[kind]?.cents, discountCents });
    return { url: session.url };
  } catch {
    return { error: m("checkoutError") };
  }
}
