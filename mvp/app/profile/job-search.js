"use client";
import { useState, useTransition, useEffect } from "react";
import { findJobs, checkFit, addGapToPlan, tailorApplicationFor, recruiterCheckFor, practiceAnswerFor, markApplied } from "./actions";
import CopyButton from "./copy-button";
import ShareButtons from "../share-buttons";
import { PENDING_KEY, agoText } from "../home-search";
import { useT, CountryPicker } from "../i18n-provider";
import { labelIn } from "@/lib/careers";
import { CREDIT_COST } from "@/lib/credit-costs";
import UpgradeLinks from "../upgrade-links";

// Tailored resume bullets and cover letter for one job (job: a search posting; pasted: a pasted posting's text).
// Written by AI only from the user's own achievements; the user edits and copies them. One AI answer each time.
// auto: start writing as soon as it appears (the user already pressed "Tailor" on the job card).
export function Tailor({ job, pasted, startOpen = false, auto = false }) {
  const { t } = useT();
  const [res, setRes] = useState(null);
  const [letter, setLetter] = useState("");
  const [busy, start] = useTransition();
  const run = () => start(async () => {
    const r = await tailorApplicationFor(job ? { id: job.id, title: job.title, company: job.company, location: job.location, snippet: job.snippet } : null, pasted || "");
    setRes(r);
    if (r.letter) setLetter(r.letter);
  });
  useEffect(() => { if (auto) run(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!res && !busy && !startOpen) return null;
  return (
    <div className="tailor">
      {!res && <button type="button" onClick={run} disabled={busy}>{busy ? t("tailor.working") : <>{t("tailor.button")} <small className="credit-cost">{t("billing.cost", { n: CREDIT_COST.tailor_application })}</small></>}</button>}
      {busy && <p className="muted"><small>{t("tailor.wait")}</small></p>}
      {res && res.error && <p className={res.upgrade ? "warn" : "error"}>{res.error}{res.upgrade ? <><UpgradeLinks /></> : <> <button type="button" className="ghost mini" onClick={run} disabled={busy}>{t("tailor.retry")}</button></>}</p>}
      {res && !res.error && (
        <>
          <p><small>{res.proofFirst ? <><span className="badge">{t("recruiter.pro")}</span> {res.cited?.length ? t("proofFirst.cited", { names: res.cited.join(", ") }) : t("proofFirst.linkOnly")}</> : t("proofFirst.teaser")}</small></p>
          {res.matched.length > 0 && <p><small><strong>{t("tailor.matched")}</strong> {res.matched.join(" · ")}</small></p>}
          {res.gaps.length > 0 && <p><small><strong>{t("tailor.gaps")}</strong> {res.gaps.join(" · ")}</small></p>}
          {res.bullets.length > 0 && (
            <>
              <h4>{t("tailor.bullets")}</h4>
              <ul>{res.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
              <CopyButton text={res.bullets.map((b) => `• ${b}`).join("\n")} label={t("tailor.copyBullets")} />
              {res.dropped > 0 && <p><small>{t("bullets.dropped", { n: res.dropped })}</small></p>}
            </>
          )}
          {letter && (
            <>
              <h4>{t("tailor.letter")}</h4>
              <label htmlFor={`letter-${job ? job.id : "pasted"}`} className="visually-hidden">{t("tailor.letter")}</label>
              <textarea id={`letter-${job ? job.id : "pasted"}`} rows={10} value={letter} onChange={(e) => setLetter(e.target.value)} />
              <CopyButton text={letter} label={t("tailor.copyLetter")} />
              {res.unverified.length > 0 && <p className="warn"><small>{t("tailor.unverified", { nums: res.unverified.join(", ") })}</small></p>}
            </>
          )}
          <p><small>{t("tailor.note")}</small></p>
          <RecruiterCheck job={job} pasted={pasted} letter={letter} bullets={res.bullets} />
        </>
      )}
    </div>
  );
}

// A new answer replaces the old one; an error (limit reached, AI busy) shows without wiping the last good answer.
const keep = (setRes, setErr, r) => { if (r?.error) return setErr(r); setErr(null); setRes(r); };

// Interview practice (Pro): answer one of the recruiter's questions in writing, get that recruiter's feedback.
function Practice({ q, job, pasted }) {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState("");
  const [res, setRes] = useState(null);
  const [err, setErr] = useState(null); // shown under the last good answer, which stays on screen
  const [busy, start] = useTransition();
  const run = () => start(async () => {
    keep(setRes, setErr, await practiceAnswerFor(job ? { id: job.id, title: job.title, company: job.company, location: job.location, snippet: job.snippet } : null, pasted || "", q, answer));
  });
  return (
    <div className="practice">
      <p>{q} {!open && <button type="button" className="ghost mini" onClick={() => setOpen(true)}>{t("interview.practice")}</button>}</p>
      {open && (
        <>
          <textarea rows={4} value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder={t("interview.placeholder")} aria-label={t("interview.placeholder")} maxLength={3000} />
          <button type="button" onClick={run} disabled={busy || answer.trim().length < 10}>{busy ? t("interview.working") : <>{t("interview.feedback")} <small className="credit-cost">{t("billing.cost", { n: CREDIT_COST.interview_feedback })}</small></>}</button>
          {err && <p className={err.upgrade ? "warn" : "error"}>{err.error}{err.upgrade && <><UpgradeLinks /></>}</p>}
          {res && (
            <div className="recruiter-read">
              <p className={`keep keep-${res.verdict === "strong" ? "yes" : res.verdict === "okay" ? "maybe" : "no"}`}><strong>{t(`interview.verdict.${res.verdict}`)}</strong> {res.why}</p>
              {res.good.length > 0 && <><h5>{t("interview.good")}</h5><ul>{res.good.map((x, i) => <li key={i}>{x}</li>)}</ul></>}
              {res.improve.length > 0 && <><h5>{t("interview.improve")}</h5><ul>{res.improve.map((x, i) => <li key={i}>{x}</li>)}</ul></>}
              {res.outline.length > 0 && <><h5>{t("interview.outline")}</h5><ol>{res.outline.map((x, i) => <li key={i}>{x}</li>)}</ol></>}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// Recruiter check (Pro): an AI recruiter at the user's level reads the application above, as edited.
function RecruiterCheck({ job, pasted, letter, bullets }) {
  const { t } = useT();
  const [res, setRes] = useState(null);
  const [err, setErr] = useState(null); // e.g. "That was your free try": the read they already got stays on screen
  const [busy, start] = useTransition();
  const run = () => start(async () => {
    keep(setRes, setErr, await recruiterCheckFor(job ? { id: job.id, title: job.title, company: job.company, location: job.location, snippet: job.snippet } : null, pasted || "", letter, bullets));
  });
  const List = ({ title, items }) => items.length > 0 && <><h5>{title}</h5><ul>{items.map((x, i) => <li key={i}>{x}</li>)}</ul></>;
  return (
    <div className="recruiter-check">
      <h4>{t("recruiter.title")}</h4>
      <p className="muted"><small>{t("recruiter.lead")}</small></p>
      <button type="button" className={res ? "ghost" : ""} onClick={run} disabled={busy}>
        {busy ? t("recruiter.working") : <>{res ? t("recruiter.again") : t("recruiter.button")} <small className="credit-cost">{t("billing.cost", { n: CREDIT_COST.recruiter_check })}</small></>}
      </button>
      {err && <p className={err.upgrade ? "warn" : "error"}>{err.error}{err.upgrade && <><UpgradeLinks /></>}</p>}
      {res && (
        <div className="recruiter-read">
          <p><small>{t("recruiter.who", { level: t(`recruiter.level.${res.level}`), where: t(res.agency ? "recruiter.agency" : "recruiter.inhouse"), kind: t(res.tech ? "recruiter.specialist" : "recruiter.generalist") })}</small></p>
          <p className={`keep keep-${res.keep}`}><strong>{t(`recruiter.keep.${res.keep}`)}</strong> {res.why}</p>
          {res.scorecard.length > 0 && (
            <table className="scorecard"><tbody>
              {res.scorecard.map((r, i) => <tr key={i}><td>{r.must_have}</td><td className={`sc-${r.status}`}>{t(`recruiter.status.${r.status}`)}</td><td><small>{r.note}</small></td></tr>)}
            </tbody></table>
          )}
          <List title={t("recruiter.fixes")} items={res.fixes} />
          <List title={t("recruiter.skip")} items={res.skip} />
          <List title={t("recruiter.unsupported")} items={res.unsupported} />
          {res.questions.length > 0 && (
            <>
              <h5>{t("recruiter.questions")}</h5>
              {res.questions.map((q, i) => <Practice key={i} q={q} job={job} pasted={pasted} />)}
            </>
          )}
          <p><small>{t("recruiter.note")}</small></p>
        </div>
      )}
    </div>
  );
}

// Shows which skills a job asks for: proof (quoted from the user's achievements), ticked only, or a gap.
function FitRows({ fit }) {
  const { t, dict } = useT();
  const [added, setAdded] = useState({});
  const [pending, start] = useTransition();
  if (!fit.total) return <p><small>{t("fit.noSkills")}</small></p>;
  return (
    <ul className="fit-list">
      {fit.rows.map((r) => (
        <li key={r.tag} className={`fit-${r.status}`}>
          <span className="fit-icon" aria-hidden="true">{r.status === "proof" ? "✓" : r.status === "claimed" ? "~" : "✕"}</span>
          <span>
            <strong>{labelIn(dict, r.tag)}</strong>{" "}
            {r.status === "proof" && <small>{t("fit.proof")} &ldquo;{r.quote}&rdquo;</small>}
            {r.status === "claimed" && <small>{t("fit.claimed")}</small>}
            {/* Close the gap: a 1-week step that ends in proof, one tap into the plan. */}
            {r.status !== "proof" && dict.gapSteps[r.tag] && (
              <span className="gap-step">
                <small><strong>{r.status === "gap" ? t("fit.closeGap") : t("fit.proveIt")}</strong> {dict.gapSteps[r.tag]}</small>
                {added[r.tag] ? <small className="gap-done">{added[r.tag]}</small> : (
                  <button type="button" className="mini" disabled={pending} onClick={() => start(async () => {
                    const res = await addGapToPlan(r.tag);
                    setAdded((a) => ({ ...a, [r.tag]: res.error || (res.already ? t("fit.already") : t("fit.added")) }));
                  })}>{t("fit.addToPlan")}</button>
                )}
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

// A search started on the homepage ("See my fit"), waiting until the Passport is saved.
export function PendingNote() {
  const { t } = useT();
  const [q, setQ] = useState("");
  useEffect(() => { try { setQ(window.localStorage.getItem(PENDING_KEY) || ""); } catch {} }, []);
  if (!q) return null;
  return <p className="pending-note">{t("jobs.pending", { q })}</p>;
}

// A button anywhere on the page that runs a search in the jobs step and scrolls there.
export function SearchFor({ query, children }) {
  return (
    <button type="button" className="ghost" onClick={() => {
      window.dispatchEvent(new CustomEvent("goldie:search", { detail: { query } }));
      document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }}>{children}</button>
  );
}

// The postings for one search, each with a fit check. In Goldie's chat (compact) the first 5 show, then "Show more".
export function JobResults({ result, compact = false }) {
  const { t } = useT();
  const [open, setOpen] = useState(null);
  const [shown, setShown] = useState(compact ? 5 : 15);
  const [tailoring, setTailoring] = useState({});
  // After "Apply" opens a posting, ask once: "I applied" ticks the plan's apply step (and the Jobs step).
  const [applied, setApplied] = useState({});
  const [, startApplied] = useTransition();
  const sayApplied = (j) => startApplied(async () => { const r = await markApplied({ title: j.title, company: j.company, url: j.url }); setApplied((a) => ({ ...a, [j.id]: r.error ? r.error : "done" })); });
  const links = (list) => list.map(([site, url], i) => <span key={site}>{i > 0 && " · "}<a href={url} target="_blank" rel="noopener noreferrer">{site}</a></span>);
  return (
    <div className={compact ? "job-results compact" : "job-results"} aria-live="polite">
      <p className="job-summary"><span className="live-dot" aria-hidden="true" /> {result.query.summary}{result.jobs && result.jobs.length ? ` · ${t("jobs.found", { n: result.total })}` : ""}</p>
      {result.error ? (
        <>
          <p className="warn">{t(`jobs.errors.${["off", "keys", "limit"].includes(result.error) ? result.error : "down"}`)}</p>
          <p>{links(result.links)}</p>
        </>
      ) : !result.jobs.length ? (
        <>
          <p>{t("jobs.noneMatched")}</p>
          <p>{links(result.links)}</p>
        </>
      ) : (
        <>
          {result.jobs.slice(0, shown).map((j) => (
            <article key={j.id} className="job">
              <div className="job-head">
                <div>
                  <h3>{j.title}</h3>
                  <p className="muted">{j.company}{j.location && ` · ${j.location}`}{j.created && ` · ${t("jobs.posted", { ago: agoText(t, j.created) })}`}</p>
                  {j.salary && <p><small>{j.salary}</small></p>}
                </div>
                {j.fit.total > 0 && <span className={`badge ${j.fit.proven === j.fit.total ? "badge-full" : ""}`}>{t("jobs.proofBadge")} {j.fit.proven}/{j.fit.total}</span>}
              </div>
              <div className="job-actions">
                <a className="cta small" href={j.url} target="_blank" rel="noopener noreferrer" onClick={() => setApplied((a) => ({ ...a, [j.id]: a[j.id] || "ask" }))}>{t("jobs.apply")}</a>
                {applied[j.id] === "ask" && <button type="button" className="ghost" onClick={() => sayApplied(j)}>{t("jobs.iApplied")}</button>}
                {applied[j.id] === "done" && <small className="ok">{t("jobs.appliedSaved")}</small>}
                {applied[j.id] && !["ask", "done"].includes(applied[j.id]) && <small className="warn">{applied[j.id]}</small>}
                <button type="button" className="ghost" aria-expanded={open === j.id} onClick={() => setOpen(open === j.id ? null : j.id)}>{open === j.id ? t("jobs.hideFit") : t("jobs.fitCheck")}</button>
                {!compact && <button type="button" className="ghost" onClick={() => setTailoring({ ...tailoring, [j.id]: true })} disabled={tailoring[j.id]}>{t("tailor.short")}</button>}
                {!compact && <ShareButtons compact url={j.url} text={t("share.jobText", { title: j.title, company: j.company })} />}
                <small className="job-source">{t("jobs.via", { source: j.source })}</small>
              </div>
              {open === j.id && (
                <div className="fit-box">
                  {j.snippet && <p><small>{t("jobs.fromListing")} &ldquo;{j.snippet}&rdquo;</small></p>}
                  <FitRows fit={j.fit} />
                  {!compact && !tailoring[j.id] && <p><button type="button" onClick={() => setTailoring({ ...tailoring, [j.id]: true })}>{t("tailor.button")}</button> <small>{t("tailor.offer")}</small></p>}
                </div>
              )}
              {tailoring[j.id] && <Tailor job={j} startOpen auto key={`t-${j.id}`} />}
            </article>
          ))}
          {result.jobs.length > shown && (
            <button type="button" className="ghost" onClick={() => setShown(shown + (compact ? 10 : 15))}>{t("jobs.showMore", { n: Math.min(compact ? 10 : 15, result.jobs.length - shown) })}</button>
          )}
          {result.boardsOnly
            ? <p><small>{t("jobs.boardsOnly", { country: result.boardsOnly })} {links(result.links)}</small></p>
            : <p><small>{t("jobs.realFrom")} <a href="https://www.adzuna.com" target="_blank" rel="noopener noreferrer">Adzuna</a> {t("jobs.realRest")} {links(result.links)}</small></p>}
        </>
      )}
    </div>
  );
}

// starters: [[what the chip says, what it searches for], ...]
export default function JobSearch({ starters }) {
  const { t } = useT();
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [posting, setPosting] = useState("");
  const [pasted, setPasted] = useState(null);
  const [pending, start] = useTransition();
  const [checking, startCheck] = useTransition();

  const search = (q, shown = q) => {
    setText(shown);
    start(async () => setResult(await findJobs(q)));
  };

  // A search started on the homepage runs here once, now with fit checks.
  useEffect(() => {
    let q = null;
    try { q = window.localStorage.getItem(PENDING_KEY); window.localStorage.removeItem(PENDING_KEY); } catch {}
    if (q) { search(q); setTimeout(() => document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth", block: "start" }), 300); }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Goldie can run a search for the user ("find me NBA jobs").
  useEffect(() => {
    const onSearch = (e) => search(String((e.detail && e.detail.query) || "").slice(0, 200));
    window.addEventListener("goldie:search", onSearch);
    return () => window.removeEventListener("goldie:search", onSearch);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div>
      <CountryPicker onChange={() => { if (result) search(text || "sports jobs"); }} />
      <form className="job-form" onSubmit={(e) => { e.preventDefault(); search(text); }}>
        <label htmlFor="job-q" className="visually-hidden">{t("jobs.label")}</label>
        <input id="job-q" type="text" maxLength={200} value={text} onChange={(e) => setText(e.target.value)} placeholder={t("jobs.placeholder")} />
        <button type="submit" disabled={pending}>{pending ? t("jobs.searching") : t("jobs.search")}</button>
      </form>
      <div className="chips">
        {starters.map(([label, q]) => <button type="button" key={label} disabled={pending} onClick={() => search(q, label)}>{label}</button>)}
      </div>

      {pending && <div className="job-skeleton" aria-label={t("jobs.searching")}><span /><span /><span /></div>}

      {result && !pending && <JobResults result={result} />}

      <details className="paste-fit">
        <summary>{t("jobs.pasteSummary")}</summary>
        <label htmlFor="posting">{t("jobs.pasteLabel")}</label>
        <textarea id="posting" rows={5} maxLength={8000} value={posting} onChange={(e) => setPosting(e.target.value)} />
        <button type="button" disabled={checking || !posting.trim()} onClick={() => startCheck(async () => setPasted(await checkFit(posting)))}>{checking ? t("jobs.checking") : t("jobs.checkFit")}</button>
        {pasted && pasted.error && <p className="error">{pasted.error}</p>}
        {pasted && pasted.fit && (
          <div className="fit-box">
            <p><strong>{t("jobs.proofFor", { proven: pasted.fit.proven, total: pasted.fit.total })}</strong></p>
            <FitRows fit={pasted.fit} />
            <Tailor pasted={posting} startOpen key={posting.length} />
          </div>
        )}
      </details>
    </div>
  );
}
