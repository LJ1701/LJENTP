"use client";
import { useT } from "./i18n-provider";
import { PLANS } from "@/lib/plans";

// "Go Pro" and "Buy credits" in one click: straight to Stripe's payment page via /billing/checkout (8 Dec 2026).
// only="pro" shows just Pro (for Pro-tool limits); the default also offers a credit pack (for running out of credits).
const usd = (c) => "$" + (c % 100 ? (c / 100).toFixed(2) : c / 100);
export default function UpgradeLinks({ only = "", big = false }) {
  const { t } = useT();
  return (
    <span className="upgrade-links">
      {" "}<a className={big ? "cta small" : "upgrade-pro"} href="/billing/checkout?kind=pro" rel="nofollow">{t("upgrade.pro", { price: usd(PLANS.pro.cents) })}</a>
      {only !== "pro" && <>{" "}<a className={big ? "cta small ghost" : "upgrade-pack"} href="/billing/checkout?kind=pack" rel="nofollow">{t("upgrade.pack", { n: 15, price: usd(PLANS.pack.cents) })}</a></>}
    </span>
  );
}
