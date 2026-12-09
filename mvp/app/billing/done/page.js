import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { adminClient } from "@/lib/supabase/admin";
import { getCheckout, periodEnd, isSubscription } from "@/lib/stripe";
import { PLANS, packSpend } from "@/lib/billing";
import { getT } from "@/lib/i18n-server";

export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const { t } = await getT();
  return { title: t("paid.metaTitle") };
}

// Stripe sends the buyer here after paying. We never trust the link itself: the checkout is looked up with
// Stripe, must belong to this user and be paid, and is applied once only (the database refuses repeats).
export default async function PaymentDone({ searchParams }) {
  const { session_id } = await searchParams;
  const { t } = await getT();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/");

  let message = t("paid.failed");
  let ok = false;
  let nudge = null;
  try {
    const db = adminClient();
    const s = /^cs_[A-Za-z0-9_]+$/.test(String(session_id)) && db ? await getCheckout(session_id) : null;
    const kind = s?.metadata?.kind;
    if (s && s.client_reference_id === user.id && s.status === "complete" && ["pack", "pro", "student", "quarter", "year"].includes(kind)) {
      const sub = isSubscription(kind);
      const paid = sub ? ["active", "trialing"].includes(s.subscription?.status) : s.payment_status === "paid";
      if (paid) {
        const customer = typeof s.customer === "string" ? s.customer : s.customer?.id || null;
        // Passes (3 months, a year): the database adds this many days on top of any Pro time left.
        const until = sub ? periodEnd(s.subscription) : PLANS[kind]?.days ? new Date(Date.now() + PLANS[kind].days * 86400000).toISOString() : null;
        const { error } = await db.rpc("apply_payment", {
          p_session: s.id, p_user: user.id, p_kind: kind, p_pro_until: until,
          p_customer: customer, p_subscription: sub ? s.subscription.id : null
        });
        if (!error) {
          ok = true;
          message = kind === "pack" ? t("paid.pack") : t("paid.pro");
          if (kind === "pack") {
            const spent = await packSpend(user.id);
            if (spent >= 2 * PLANS.pack.cents) nudge = t("paid.packNudge", { spent: "$" + spent / 100 });
          }
        }
      }
    }
  } catch { /* falls through to the "couldn't confirm" message */ }

  return (
    <div className="card" style={{ textAlign: "center", marginTop: 24 }}>
      <h1>{ok ? <span className="gold-text">{t("paid.thanks")}</span> : t("paid.title")}</h1>
      <p className={ok ? "ok" : "error"}>{message}</p>
      {/* Guests can pay in one click (8 Dec 2026); saving the Passport keeps the purchase if the browser is lost. */}
      {ok && user.is_anonymous && <p className="warn">{t("paid.saveGuest")} <a href="/profile">{t("paid.saveLink")}</a></p>}
      {nudge && <p className="warn">{nudge} <a href="/billing/checkout?kind=pro" rel="nofollow">{t("paid.seePro")}</a></p>}
      <a className="cta" href="/profile">{t("paid.back")}</a>
      <p><small><a href="/pricing">{t("paid.seePlan")}</a></small></p>
    </div>
  );
}
