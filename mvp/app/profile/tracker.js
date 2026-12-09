"use client";
import { useState, useTransition } from "react";
import { useT } from "../i18n-provider";
import UpgradeLinks from "../upgrade-links";
import { addApplication, setApplicationStatus, setFollowUp, creditHire, readJobLinkFor } from "./actions";
import CopyButton from "./copy-button";

// Application tracker and hire report (5 Dec 2026; supabase/022_pro_plans.sql).
// Everyone sees their applications and can say "I got this job" and credit the people who confirmed their
// work (that's the moat: hires traced to confirmations). Pro adds statuses (interview, offer, rejected) and
// follow-up dates, with "Follow up today" when one is due. Since 8 Dec 2026 free accounts get those on their
// 10 most recent applications and guests on 3 (track = how many; lib/limits.js); Pro on every one.
const STATUSES = ["applied", "interview", "offer", "hired", "rejected"];

// Per-job proof links (8 Dec 2026; supabase/026_job_proof_links.sql): each application has its own copy of the
// user's proof link (?a=code). Pasted into that application on any job board, it tells the user when the
// employer opened their proof. Everyone gets the links; "opened" shows on the same applications as statuses.
export default function Tracker({ apps, refs, pro, track = 0, guest = false, proofUrl = "" }) {
  const { t, lang } = useT();
  const [list, setList] = useState(apps);
  const [busy, start] = useTransition();
  const [error, setError] = useState("");
  const [crediting, setCrediting] = useState(null);
  const today = new Date().toISOString().slice(0, 10);
  const day = (iso) => new Date(iso).toLocaleDateString(lang, { month: "short", day: "numeric" });
  const patch = (id, change) => setList((l) => l.map((a) => (a.id === id ? { ...a, ...change } : a)));
  const status = (a, s) => start(async () => {
    const r = await setApplicationStatus(a.id, s);
    if (r.error) return setError(r.error);
    setError(""); patch(a.id, { status: s });
    if (s === "hired" && refs.length) setCrediting(a.id);
  });
  const [draft, setDraft] = useState({ url: "", title: "", company: "" });
  const [reading, setReading] = useState(false);
  const [readUrl, setReadUrl] = useState("");
  // Paste a job link from anywhere: the title and company fill themselves in when the page allows it.
  const readLink = async (url) => {
    if (!/^https?:\/\//.test(url) || reading || url === readUrl) return;
    setReading(true); setError(""); setReadUrl(url);
    const r = await readJobLinkFor(url);
    setReading(false);
    if (r.error) return setError(r.error);
    setDraft((d) => ({ ...d, title: d.title || r.title, company: d.company || r.company }));
  };
  const add = (form) => start(async () => {
    const r = await addApplication(form.get("title"), form.get("company"), form.get("url"));
    if (r.error) return setError(r.error);
    setError(""); setList((l) => [r.app, ...l]); setDraft({ url: "", title: "", company: "" });
  });
  const full = (a) => pro || list.indexOf(a) < track;
  const due = list.filter((a) => full(a) && a.follow_up_on && a.follow_up_on <= today && ["applied", "interview"].includes(a.status));

  return (
    <div className="card tracker">
      <h3>{t("tracker.title")} </h3>
      {due.length > 0 && <p className="warn"><small>{t("tracker.due", { n: due.length })}</small></p>}
      {list.length === 0 && <p className="muted"><small>{t("tracker.empty")}</small></p>}
      {list.length > 0 && (proofUrl ? <p className="muted"><small>{t("tracker.howTo")}</small></p> : list.some((a) => a.link_code) && <p className="muted"><small>{t("tracker.needPublic")} <a href="/profile?tab=share">{t("tracker.shareTab")}</a></small></p>)}
      {list.length > 0 && (
        <ul className="tracker-list">
          {list.map((a) => (
            <li key={a.id} className={a.status === "hired" ? "hired" : ""}>
              <div>
                <strong>{a.url ? <a href={a.url} target="_blank" rel="noopener noreferrer">{a.title}</a> : a.title}</strong>
                {a.company && <> · {a.company}</>}
                <small className="muted"> · {t("tracker.appliedOn", { date: day(a.applied_at) })}</small>
              </div>
              <div className="tracker-actions">
                {full(a) ? (
                  <select value={a.status} onChange={(e) => status(a, e.target.value)} disabled={busy} aria-label={t("tracker.statusLabel")}>
                    {STATUSES.map((s) => <option key={s} value={s}>{t(`tracker.status.${s}`)}</option>)}
                  </select>
                ) : a.status === "hired" ? <strong>{t("tracker.status.hired")}</strong> : (
                  <button type="button" className="ghost mini" onClick={() => status(a, "hired")} disabled={busy}>{t("tracker.gotIt")}</button>
                )}
                {full(a) && ["applied", "interview"].includes(a.status) && (
                  <label className="follow-up"><small>{a.follow_up_on && a.follow_up_on <= today ? <strong>{t("tracker.followToday")}</strong> : t("tracker.followOn")}</small>{" "}
                    <input type="date" value={a.follow_up_on || ""} onChange={(e) => start(async () => { const r = await setFollowUp(a.id, e.target.value); if (!r.error) patch(a.id, { follow_up_on: e.target.value }); })} />
                  </label>
                )}
                {a.status === "hired" && refs.length > 0 && crediting !== a.id && <button type="button" className="ghost mini" onClick={() => setCrediting(a.id)}>{a.credited?.length ? t("tracker.credited", { n: a.credited.length }) : t("tracker.credit")}</button>}
              </div>
              {proofUrl && a.link_code && (
                <div className="job-proof">
                  <CopyButton text={`${proofUrl}?a=${a.link_code}`} label={t("tracker.copyJobLink")} />
                  <small className={a.opened_at && full(a) ? "ok" : "muted"}>
                    {!full(a) ? t("tracker.openedPro") : a.opened_at ? t("tracker.opened", { date: day(a.opened_at), n: a.opens || 1 }) : t("tracker.notOpened")}
                  </small>
                </div>
              )}
              {crediting === a.id && <Credit app={a} refs={refs} onDone={(ids) => { patch(a.id, { credited: ids }); setCrediting(null); }} />}
            </li>
          ))}
        </ul>
      )}
      <details className="tracker-add">
        <summary>{t("tracker.add")}</summary>
        <form action={add}>
          <input name="url" type="url" maxLength={500} placeholder={t("tracker.linkFirst")} aria-label={t("tracker.link")} value={draft.url}
            onChange={(e) => setDraft((d) => ({ ...d, url: e.target.value }))} onPaste={(e) => readLink(e.clipboardData.getData("text").trim())} onBlur={(e) => readLink(e.target.value.trim())} />
          {reading && <small className="muted">{t("tracker.reading")}</small>}
          <input name="title" required maxLength={200} placeholder={t("tracker.jobTitle")} aria-label={t("tracker.jobTitle")} value={draft.title} onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))} />
          <input name="company" maxLength={120} placeholder={t("tracker.company")} aria-label={t("tracker.company")} value={draft.company} onChange={(e) => setDraft((d) => ({ ...d, company: e.target.value }))} />
          <button type="submit" disabled={busy}>{t("tracker.save")}</button>
        </form>
      </details>
      {error && <p className="error"><small>{error}</small></p>}
      {!pro && <p><small className="muted">{t(guest ? "tracker.guestNote" : "tracker.freeNote", { n: track, free: 10 })} {!guest && <UpgradeLinks only="pro" />}</small></p>}
    </div>
  );
}

// Hire report: tick the people whose confirmations helped. They're named on the public proof page as assists.
function Credit({ app, refs, onDone }) {
  const { t } = useT();
  const [picked, setPicked] = useState(app.credited?.length ? app.credited : refs.map((r) => r.id));
  const [busy, start] = useTransition();
  return (
    <div className="credit-hire">
      <p><small>{t("tracker.creditLead")}</small></p>
      {refs.map((r) => (
        <label key={r.id} className="check">
          <input type="checkbox" checked={picked.includes(r.id)} onChange={(e) => setPicked((p) => (e.target.checked ? [...p, r.id] : p.filter((x) => x !== r.id)))} />
          {" "}{r.ref_name}{r.ref_role || r.ref_org ? ` · ${[r.ref_role, r.ref_org].filter(Boolean).join(", ")}` : ""}
        </label>
      ))}
      <button type="button" disabled={busy} onClick={() => start(async () => { const res = await creditHire(app.id, picked); if (!res.error) onDone(picked); })}>{t("tracker.creditSave")}</button>
    </div>
  );
}
