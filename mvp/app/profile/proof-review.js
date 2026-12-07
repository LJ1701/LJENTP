"use client";
import { useState, useTransition } from "react";
import { proofReviewFor } from "./actions";
import { useT } from "../i18n-provider";

// Goldie's proof review (7 Dec 2026): one button, three viewpoints, one next step. The work happens in the
// server action; this only shows it. Private to the user: nothing here reaches the public proof page.
const VIEWS = ["hiring", "skeptic", "peer"];

export default function ProofReview({ cost }) {
  const { t } = useT();
  const [r, setR] = useState(null);
  const [pending, start] = useTransition();
  const run = () => start(async () => setR(await proofReviewFor()));
  const go = (id) => {
    const el = document.getElementById(`item-${id}`);
    if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("pf-flash"); setTimeout(() => el.classList.remove("pf-flash"), 2500); }
  };

  return (
    <section aria-label={t("review.title")} className="proof-review">
      <h3>{t("review.title")}</h3>
      <p className="muted">{t("review.lead")}</p>
      <button type="button" disabled={pending} onClick={run}>
        {pending ? t("review.working") : <>{t(r && !r.error ? "review.again" : "review.btn")} <small className="credit-cost">{t("billing.cost", { n: cost })}</small></>}
      </button>
      {r && r.error && <p className={r.upgrade ? "warn" : "error"}>{r.error}{r.upgrade && <> <a href="/pricing">{t("billing.seePlans")}</a></>}</p>}
      {r && !r.error && (
        <>
          <div className="review-views">
            {VIEWS.map((v) => (
              <div key={v} className="review-view">
                <h4>{t(`review.${v}`)}</h4>
                <p>{r[v].take}</p>
                {r[v].points.length > 0 && <ul>{r[v].points.map((x, i) => <li key={i}>{x}</li>)}</ul>}
              </div>
            ))}
          </div>
          {r.nextStep && (
            <div className="review-next">
              <h4>{t("review.next")}</h4>
              <p>{r.nextStep}</p>
              {r.nextId && <button type="button" className="ghost mini" onClick={() => go(r.nextId)}>{t(r.nextKind === "reference" && !r.nextConfirmed ? "review.goConfirm" : "review.goItem")}</button>}
            </div>
          )}
          <p className="pf-meta"><small>{t("review.note")}</small></p>
        </>
      )}
    </section>
  );
}
