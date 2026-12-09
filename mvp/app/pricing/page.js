import { createClient } from "@/lib/supabase/server";
import { LIMITS } from "@/lib/limits";
import { billingStatus, GUEST_CREDITS, FREE_CREDITS, PACK_CREDITS, PRO_CREDITS, PLANS, isStudentEmail, studentActive, studentUntil, packSpend, packDiscount } from "@/lib/billing";
import { CREDIT_COST } from "@/lib/credit-costs";
import { getSubscription } from "@/lib/stripe";
import { getT } from "@/lib/i18n-server";
import { fill } from "@/lib/i18n";
import { setProRenewal, joinProgram, requestPilot, sendStudentCheck } from "../billing/actions";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { t } = await getT();
  return { title: t("pricing.metaTitle"), description: t("pricing.metaDescription") };
}

export default async function Pricing({ searchParams }) {
  const { error, ok, canceled, pilot, pilot_error } = await searchParams;
  const { t, lang, dict } = await getT();
  const P = dict.pricing;
  const day = (iso) => new Date(iso).toLocaleDateString(lang, { month: "short", day: "numeric", year: "numeric" });
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const status = user ? await billingStatus(user.id) : null;
  let cancelling = false;
  if (status?.pro && status.subscription) {
    try { cancelling = !!(await getSubscription(status.subscription)).cancel_at_period_end; } catch { /* show as renewing */ }
  }
  const guest = user?.is_anonymous;
  const studentRow = { student_verified_at: status?.studentVerifiedAt };
  const student = studentActive(user, studentRow);
  const usd = (cents) => "$" + (cents % 100 ? (cents / 100).toFixed(2) : cents / 100);
  const spent = user && !guest && !status?.pro ? await packSpend(user.id) : 0;
  const proKind = student ? "student" : "pro";
  const off = packDiscount(spent, proKind);
  const packApps = Math.floor(PACK_CREDITS / CREDIT_COST.tailor_application);

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">{t("pricing.eyebrow")}</p>
        <h1>{t("pricing.title")} <span className="gold-text">{t("pricing.titleGold")}</span></h1>
        <p className="muted">{t("pricing.sub")}</p>
      </div>
      {error && <p className="error">{error}</p>}
      {ok && <p className="ok">{ok}</p>}
      {canceled && <p className="warn">{t("pricing.canceled")}</p>}

      {status?.ready && (
        <div className="card plan-status">
          <h2>{t("pricing.yourPlan")}</h2>
          <p>{status.pro ? <><strong>{t("pricing.proLine", { left: status.proLeft, n: PRO_CREDITS })}</strong> · {cancelling ? t("pricing.cancelledUntil", { date: day(status.proUntil) }) : t("pricing.renewsOn", { date: day(status.proUntil) })}</>
            : status.program ? <strong>{t("pricing.programLine", { name: status.program.name, date: day(status.program.until) })}</strong>
            : <><strong>{t("pricing.freeLine", { left: status.freeLeft, n: status.free || FREE_CREDITS })}</strong>{status.packLeft > 0 && <> · {t("pricing.packLine", { n: status.packLeft })}</>}</>}</p>
          {status.pro && (
            <form action={setProRenewal}>
              <input type="hidden" name="renew" value={cancelling ? "1" : "0"} />
              <button type="submit" className="ghost">{cancelling ? t("pricing.keepPro") : t("pricing.cancelPro")}</button>
            </form>
          )}
        </div>
      )}

      {/* Restyled 8 Dec 2026: three plans, one click from each button to Stripe's payment page (/billing/checkout). */}
      <div className="plans">
        <div className="plan">
          <p className="plan-name">{t("pricing.freeName")}</p>
          <p className="plan-price">$0</p>
          <p className="plan-tag">{t("pricing.freeTag")}</p>
          <a className="cta plan-cta ghost-cta" href={user ? "/profile" : "/"}>{user ? t("pricing.openPassport") : t("pricing.startFree")}</a>
          <ul className="plan-list">{P.freeItems.map((x) => <li key={x}>{fill(x, { n: FREE_CREDITS })}</li>)}</ul>
          <p className="plan-note">{t("pricing.tryFree", { r: LIMITS.recruiter.free, i: LIMITS.interview.free, p: LIMITS.proofFirst.free, c: LIMITS.reminder.free })}</p>
        </div>
        {/* AI credits (5 Dec 2026): proof stays free; extra AI is paid for, priced in line with what it costs us. */}
        <div className="plan">
          <p className="plan-name">{t("pricing.packName")}</p>
          <p className="plan-price">{usd(PLANS.pack.cents)} <small>{t("pricing.perPack")}</small></p>
          <p className="plan-tag">{t("pricing.packTag", { n: PACK_CREDITS })}</p>
          <a className="cta plan-cta" href="/billing/checkout?kind=pack" rel="nofollow">{t("pricing.buyPackPlain")}</a>
          <ul className="plan-list">{P.packItems.map((x) => <li key={x}>{fill(x, { n: PACK_CREDITS, apps: packApps })}</li>)}</ul>
        </div>
        {/* Pro: $35 a month, $12 for an active student (8 Dec 2026; was $30 / $10), or pay once for 3 months or a year. */}
        <div className="plan plan-pro">
          <span className="plan-badge">{t("pricing.fullPro")}</span>
          <p className="plan-name">{t("pricing.proName")}</p>
          <p className="plan-price">{usd(student ? PLANS.student.cents : PLANS.pro.cents)} <small>{t("pricing.perMonth")}</small></p>
          <p className="plan-tag">{student ? t("pricing.studentYou", { date: day(studentUntil(user, studentRow)) }) : t("pricing.studentNote")} {t("pricing.noActivation")}</p>
          {status?.pro ? <button type="button" className="plan-cta" disabled>{t("pricing.havePro")}</button>
            : <a className="cta plan-cta" href="/billing/checkout?kind=pro" rel="nofollow">{t("pricing.goPro")}</a>}
          {off > 0 && <p className={spent >= 2 * PLANS.pack.cents ? "warn" : "ok"}><small>{t(spent >= 2 * PLANS.pack.cents ? "pricing.packNudge" : "pricing.packCounts", { spent: usd(spent), price: usd(PLANS[proKind].cents - off), full: usd(PLANS[proKind].cents) })}</small></p>}
          {!student && isStudentEmail(user) && (
            <form action={sendStudentCheck}><button type="submit" className="ghost mini">{t("pricing.studentCheck")}</button></form>
          )}
          <ul className="plan-list">{P.proItems.map((x) => <li key={x}>{fill(x, { n: PRO_CREDITS })}</li>)}</ul>
          <p className="plan-note">{t("pricing.orOnce")}</p>
          <div className="plan-passes">
            <a className="pass" href="/billing/checkout?kind=quarter" rel="nofollow">{t("pricing.quarter", { price: usd(PLANS.quarter.cents) })}</a>
            <a className="pass" href="/billing/checkout?kind=year" rel="nofollow">{t("pricing.year", { price: usd(PLANS.year.cents) })}</a>
          </div>
          <p className="plan-note">{t("pricing.passNote")}</p>
        </div>
      </div>
      <p className="muted center"><small>🔒 {t("pricing.secure")}</small></p>

      {/* Guest / free account / Pro, from lib/limits.js so the table never disagrees with the app. */}
      <div className="card compare">
        <h2>{t("pricing.compareTitle")}</h2>
        <table>
          <thead><tr><th></th><th>{t("pricing.col.guest")}</th><th>{t("pricing.col.free")}</th><th className="compare-pro">{t("pricing.col.pro")}</th></tr></thead>
          <tbody>
            {[
              ["credits", t("pricing.val.perMonth", { n: GUEST_CREDITS }), t("pricing.val.perMonth", { n: FREE_CREDITS }), t("pricing.val.perMonth", { n: PRO_CREDITS })],
              ["recruiter", t("pricing.val.ever", { n: LIMITS.recruiter.guest }), t("pricing.val.perMonth", { n: LIMITS.recruiter.free }), t("pricing.val.noLimit")],
              ["interview", t("pricing.val.ever", { n: LIMITS.interview.guest }), t("pricing.val.perMonth", { n: LIMITS.interview.free }), t("pricing.val.noLimit")],
              ["proofFirst", t("pricing.val.saveFirst"), t("pricing.val.perMonth", { n: LIMITS.proofFirst.free }), t("pricing.val.every")],
              ["reminder", t("pricing.val.openedOnly"), t("pricing.val.perMonth", { n: LIMITS.reminder.free }), t("pricing.val.noLimit")],
              ["tracker", t("pricing.val.recent", { n: LIMITS.tracker.guest }), t("pricing.val.recent", { n: LIMITS.tracker.free }), t("pricing.val.all")],
              ["views", t("pricing.val.total"), t("pricing.val.lastN", { n: LIMITS.views.free }), t("pricing.val.everything")],
              ["proofPage", "✓", "✓", "✓"],
              ["confirmations", "✓", "✓", "✓"]
            ].map(([k, g, f, pro]) => <tr key={k}><td>{t(`pricing.row.${k}`)}</td><td>{g}</td><td>{f}</td><td className="compare-pro">{pro}</td></tr>)}
          </tbody>
        </table>
      </div>

      {guest && <p className="muted center"><small>{t("pricing.guestSave")} <a href="/profile">{t("pricing.guestLink")}</a></small></p>}

      {/* What each AI action costs in credits (lib/credit-costs.js). Everything else is free. */}
      <div className="card credit-table">
        <h2>{t("pricing.costTitle")}</h2>
        <table>
          <tbody>
            {[["coach", CREDIT_COST.coach], ["resumeRead", CREDIT_COST.resume_read], ["bullets", CREDIT_COST.resume_bullets], ["tailor", CREDIT_COST.tailor_application], ["review", CREDIT_COST.proof_review],
              ["skillEntry", CREDIT_COST.skill_feedback.entry], ["skillExperienced", CREDIT_COST.skill_feedback.experienced], ["skillExecutive", CREDIT_COST.skill_feedback.executive]].map(([k, n]) => (
              <tr key={k}><td>{t(`pricing.cost.${k}`)}</td><td className="num">{t("billing.cost", { n })}</td></tr>
            ))}
            <tr><td>{t("pricing.cost.interview")}</td><td className="num">{t("billing.cost", { n: CREDIT_COST.interview_feedback })} · {t("limits.perMonth", { n: LIMITS.interview.free })}</td></tr>
            <tr><td>{t("pricing.cost.recruiter")}</td><td className="num">{t("billing.cost", { n: CREDIT_COST.recruiter_check })} · {t("limits.perMonth", { n: LIMITS.recruiter.free })}</td></tr>
            <tr><td>{t("pricing.cost.free")}</td><td className="num"><strong>{t("pricing.cost.freeLabel")}</strong></td></tr>
          </tbody>
        </table>
      </div>

      <div className="price-grid">
        <div className="card price featured">
          <span className="badge badge-full">{t("pricing.employerBadge")}</span>
          <h2>{t("pricing.employerName")}</h2>
          <p className="price-tag">{t("pricing.employerPrice")}</p>
          <ul>{P.employerItems.map((x) => <li key={x}>{x}</li>)}</ul>
          <a className="cta small" href="/employers#post">{t("pricing.employerCta")}</a>
        </div>
      </div>

      <h2 className="step-title" id="schools">{t("pricing.schoolsTitle")}</h2>
      <div className="card">
        <p className="price-tag">{t("pricing.fromPrice")} <small>{t("pricing.perYear")}</small></p>
        <ul>{P.schoolItems.map(([b, rest]) => <li key={b}><strong>{b}</strong> {rest}</li>)}</ul>
        <p><a className="cta small" href="/program">{t("pricing.startPilot")}</a> <small>{t("pricing.pilotNote")}</small></p>

        <h3>{t("pricing.requestTitle")}</h3>
        {pilot ? <p className="ok">{t("pricing.thanks")}</p> : (
          <form action={requestPilot} className="pilot-form">
            {pilot_error && <p className="error">{pilot_error}</p>}
            <div className="row">
              <div><label htmlFor="pr-name">{t("pricing.name")}</label><input id="pr-name" name="name" type="text" required maxLength={100} /></div>
              <div><label htmlFor="pr-email">{t("pricing.email")}</label><input id="pr-email" name="email" type="email" required maxLength={200} /></div>
            </div>
            <div className="row">
              <div><label htmlFor="pr-org">{t("pricing.org")}</label><input id="pr-org" name="organization" type="text" required maxLength={150} /></div>
              <div><label htmlFor="pr-role">{t("pricing.role")}</label><input id="pr-role" name="role" type="text" placeholder={t("pricing.rolePlaceholder")} maxLength={100} /></div>
            </div>
            <label htmlFor="pr-students">{t("pricing.students")}</label>
            <input id="pr-students" name="students" type="number" min={1} max={100000} />
            <label htmlFor="pr-msg">{t("pricing.message")}</label>
            <textarea id="pr-msg" name="message" rows={3} maxLength={1000} />
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
            <button type="submit">{t("pricing.request")}</button>
          </form>
        )}
        <h3>{t("pricing.codeTitle")}</h3>
        {user ? (
          <form action={joinProgram} className="join-form">
            <input type="hidden" name="from" value="pricing" />
            <input type="text" name="code" placeholder={t("billing.codePlaceholder")} maxLength={12} aria-label={t("billing.codeLabel")} required />
            <button type="submit">{t("billing.join")}</button>
          </form>
        ) : <p><a href="/">{t("pricing.startPassport")}</a></p>}
        <p><small>{t("billing.directorSees")}</small></p>
      </div>
    </>
  );
}
