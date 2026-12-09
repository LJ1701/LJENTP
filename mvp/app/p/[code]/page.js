import { stepsWithProof } from "@/lib/plan-proof";
import { notFound } from "next/navigation";
import { getPublicProfile, getPublicPortfolio, getPublicTrust, getPublicAssessments, getPublicHires } from "@/lib/public-profile";
import { ASSESSMENT_BY_ID, CATEGORIES } from "@/lib/assessments";
import ReportForm from "../../report-form";
import { labelIn, pathName, stepText } from "@/lib/careers";
import { effectiveProfile } from "@/lib/detect";
import { workTags } from "@/lib/work-tags";
import { getT } from "@/lib/i18n-server";
import PortfolioCards from "../../portfolio-cards";
import { countryName } from "@/lib/countries";
import { recordView } from "@/lib/proof-views";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
// Title and description for link previews (LinkedIn, iMessage, group chats); the image is opengraph-image.js.
export async function generateMetadata({ params }) {
  const { code } = await params;
  const p = await getPublicProfile(code);
  const { t, dict } = await getT();
  if (!p) return { title: `${t("public.title")} · The Assist`, robots: { index: false } };
  const eff = effectiveProfile(p);
  const proofs = Object.keys(eff.evidence).length;
  const title = t("public.metaTitle", { name: p.full_name || t("public.title") });
  const description = `${[dict.roles[p.role] || p.role, dict.sports[p.sport] || p.sport].filter(Boolean).join(" · ")}${proofs ? ` · ${t("public.metaProofs", { n: proofs })}` : ""}. ${t("public.metaSee")}`;
  return { title, description, robots: { index: false }, openGraph: { title, description, type: "profile" }, twitter: { card: "summary_large_image", title, description } };
}

// Read-only public proof page. Works signed out: the database functions return this one profile and its
// proof only while its owner has the link switched on. Proof is added by the owner, not checked by
// The Assist, so the page says so instead of calling anything "verified".
export default async function PublicProfile({ params, searchParams }) {
  const { code } = await params;
  const { reported, a: appCode } = (await searchParams) || {};
  if (!/^[a-z0-9]{10}$/.test(code)) notFound();
  const [p, { items, urls }, trust, samplesRaw, hires] = await Promise.all([getPublicProfile(code), getPublicPortfolio(code), getPublicTrust(code), getPublicAssessments(code), getPublicHires(code)]);
  // Work samples whose task still exists in lib/assessments.js.
  const samples = samplesRaw.filter((s) => ASSESSMENT_BY_ID[s.task_id]);
  const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  if (!p) notFound();
  // Count this visit for the owner's "Who opened your link" (lib/proof-views.js); never the owner's own visits.
  const { data: { user: viewer } } = await (await createClient()).auth.getUser();
  await recordView(code, viewer?.id, String(appCode || ""));

  const { t, lang, dict } = await getT();
  const eff = effectiveProfile(p, workTags(items));
  if (p.steps && p.role_idx !== null && p.role_idx !== undefined) p.steps = stepsWithProof(p.steps, p.role_idx, { eff, items, attempts: samples });
  const done = p.steps ? p.steps.filter((s) => s.done).length : 0;
  const lines = String(p.achievements || "").split("\n").map((l) => l.trim()).filter(Boolean);
  // Portfolio items the owner tied to an achievement show as small tags under that line.
  const shownBy = (line) => items.filter((i) => i.achievement && i.achievement.trim() === line);
  const name = p.full_name || t("public.title");
  const tags = [...eff.skills, ...eff.interests];

  return (
    <>
      <div className="proof-hero">
        <span className="verified">{t("public.badge")}</span>
        <h1>{name}</h1>
        <p className="muted">{[dict.roles[p.role] || p.role, dict.sports[p.sport] || p.sport].filter(Boolean).join(" · ")}</p>
        {p.goal && <p><strong>{t("public.goal")}</strong> {p.goal}</p>}
        {p.work_countries?.length > 0 && <p><strong>{t("work.publicCan")}</strong> {p.work_countries.map((c) => countryName(c, lang)).join(", ")} <small className="muted">({t("work.publicStated", { name })})</small></p>}
        {p.target_countries?.length > 0 && <p><strong>{t("work.publicWant")}</strong> {p.target_countries.map((c) => countryName(c, lang)).join(", ")}</p>}
        {trust && (trust.email_verified || trust.school_domain || trust.linkedin) && (
          <p className="trust-badges">
            {trust.email_verified && <span className="trust-badge">✓ {t("trust.badgeEmail")}</span>}
            {trust.school_domain && <span className="trust-badge">✓ {t("trust.badgeSchool", { domain: trust.school_domain })}</span>}
            {trust.linkedin && <span className="trust-badge">✓ {t("trust.badgeLinkedin")}</span>}
          </p>
        )}
        {items.length > 0 && <p className="hero-stats"><a href="#portfolio">{t("evidence.publicCount", { n: items.length })}</a></p>}
      </div>

      {lines.length > 0 && (
        <section>
          <h2>{t("public.achievements")}</h2>
          <ul className="ev-public">
            {lines.map((line) => (
              <li key={line} className={shownBy(line).length ? "ev-line backed" : "ev-line"}>
                <p className="ev-text">{line}</p>
                {shownBy(line).length > 0 && (
                  <p className="ev-tags">{shownBy(line).map((i) => <a key={i.id} href="#portfolio" className="ev-chip"><span className="ev-kind">{t(`evidence.kind.${i.kind}`)}</span> {i.kind === "reference" ? i.ref_name : i.title || i.file_name || i.url}</a>)}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {items.length > 0 && (
        <section id="portfolio">
          <h2>{t("evidence.publicTitle")}</h2>
          <PortfolioCards items={items} urls={urls} t={t} lang={lang} ownerName={name} />
          <div className="trust-legend">
            <p><strong>{t("trust.legendTitle")}</strong></p>
            <ul>
              <li><span className="trust trust-2">{t("trust.legendAdded")}</span></li>
              <li><span className="trust trust-3">{t("trust.legendLink")}</span></li>
              <li><span className="trust trust-3">{t("trust.legendName")}</span></li>
              <li><span className="trust trust-2">{t("trust.legendCred")}</span></li>
              <li><span className="trust trust-3">{t("prove.legend")}</span></li>
              <li><span className="trust trust-4">{t("trust.legendConfirmed")}</span></li>
            </ul>
          </div>
          <p><small>{t("evidence.publicNote", { name })}</small></p>
        </section>
      )}

      {hires.length > 0 && (
        <section id="hires">
          <h2>{t("hires.title")}</h2>
          <ul>
            {hires.map((h, i) => (
              <li key={i}>
                <strong>{h.title}</strong>{h.company && <> · {h.company}</>} <small className="muted">· {new Date(h.hired_at).toLocaleDateString(lang, { month: "short", year: "numeric" })}</small>
                {h.assisters?.length > 0 && <><br /><small>{t("hires.assisted", { names: h.assisters.map((a) => [a.name, [a.role, a.org].filter(Boolean).join(", ")].filter(Boolean).join(" (") + ([a.role, a.org].some(Boolean) ? ")" : "")).join("; ") })}</small></>}
              </li>
            ))}
          </ul>
          <p><small className="muted">{t("hires.note", { name })}</small></p>
        </section>
      )}

      {samples.length > 0 && (
        <section id="work-samples">
          <h2>{t("prove.publicTitle")}</h2>
          <p className="muted"><small>{t("prove.publicNote", { name })}</small></p>
          <ul className="pf-grid">
            {samples.map((s) => {
              const task = ASSESSMENT_BY_ID[s.task_id];
              return (
                <li key={s.id} className="pf-card">
                  <div className="pf-body">
                    <p className="pf-kind">{CATEGORIES[task.cat]} · {task.role}</p>
                    <p className="pf-title"><strong>{task.title}</strong></p>
                    <p className={`trust ${s.over_time ? "trust-1" : "trust-3"}`}><small>{s.over_time ? t("prove.publicOver", { time: mmss(s.seconds), limit: s.limit_minutes, n: s.attempt }) : t("prove.publicTimed", { time: mmss(s.seconds), limit: s.limit_minutes, n: s.attempt })} · {new Date(s.submitted_at).toLocaleDateString(lang)}</small></p>
                    <details><summary>{t("prove.theTask")}</summary><p>{task.brief}</p>{task.data && <pre className="skill-data">{task.data}</pre>}<p><strong>{t("prove.deliver")}</strong> {task.deliver}</p></details>
                    <details open><summary>{t("prove.theirAnswer")}</summary><pre className="skill-answer">{s.answer}</pre></details>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {tags.length > 0 && (
        <section>
          <h2>{t("public.skillsTitle")}</h2>
          <ul>
            {tags.map((tag) => (
              <li key={tag}>
                <strong>{labelIn(dict, tag)}</strong>
                {eff.evidence[tag] && <> · {t("public.evidence")} &ldquo;{eff.evidence[tag]}&rdquo;</>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.role_idx !== null && p.role_idx !== undefined && p.steps && (
        <section>
          <h2>{t("public.workingToward")} <span className="gold-text">{pathName(dict, p.role_idx)}</span></h2>
          <p>{t("public.planDone", { done, total: p.steps.length })}</p>
          <div className="progress" aria-hidden="true"><span style={{ width: `${Math.round((done / p.steps.length) * 100)}%` }} /></div>
          <ul className="plan-list">
            {p.steps.map((s, i) => <li key={i}><span className={s.done ? "check done" : "check"} style={{ display: "inline-grid", placeItems: "center" }}>{s.done ? "✓" : ""}</span> <span className={s.done ? "done-text" : ""}>{stepText(dict, s, p.role_idx)}</span></li>)}
          </ul>
        </section>
      )}

      <p><small>{t("public.footnote", { date: new Date(p.updated_at).toLocaleDateString(lang) })}</small></p>
      {reported ? <p className="ok"><small>{t("trust.report.thanks")}</small></p> : <ReportForm kind="profile" target={code} t={t} />}
    </>
  );
}
