"use client";
import { useState, useEffect } from "react";
import { useT } from "../i18n-provider";
import { referenceConfirmLink, markReminded } from "./actions";
import CopyButton from "./copy-button";

// On the owner's reference card: makes the private confirm link, then helps them send it themselves
// (copy, or open their own email app with a message ready). The Assist never emails anyone.
// Confirmation chaser (5 Dec 2026; for everyone with limits since 8 Dec): shows whether the reference opened the
// request, and after 3 days without an answer offers a ready-made reminder to send from the user's own email or
// phone. chase = { left, limit, guest, pro }: reminders left this month (lib/limits.js). Guests see "opened" only.
function Chaser({ id, refName, email, requestedAt, openedAt, remindedAt, chase, t }) {
  const [msg, setMsg] = useState("");
  if (!chase) return null;
  const day = (iso) => new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const since = requestedAt ? (Date.now() - Date.parse(requestedAt)) / 86400000 : 0;
  const due = since >= 3 && (!remindedAt || (Date.now() - Date.parse(remindedAt)) / 86400000 >= 3);
  const note = chase.pro ? "" : chase.guest ? t("limits.guestNone", { n: chase.limit }) : chase.left > 0 ? t("chaser.left", { n: chase.left }) : t("limits.freeOut", { n: chase.limit });
  return (
    <div className="chaser">
      <p className="pf-meta"><small>{openedAt ? t("chaser.opened", { date: day(openedAt) }) : t("chaser.notOpened")}{remindedAt && ` · ${t("chaser.reminded", { date: day(remindedAt) })}`}</small></p>
      {note && <p className="pf-meta"><small className="muted">{note}</small></p>}
      {due && !msg && (chase.pro || chase.left > 0) && <button type="button" className="mini" onClick={() => setMsg(openedAt ? t("chaser.msgOpened", { ref: refName }) : t("chaser.msgNotOpened", { ref: refName }))}>{t("chaser.remind", { ref: refName })}</button>}
      {msg && <ReminderSend id={id} msg={msg} email={email} t={t} />}
    </div>
  );
}

function ReminderSend({ id, msg, email, t }) {
  const [url, setUrl] = useState("");
  const done = () => markReminded(id);
  useEffect(() => { referenceConfirmLink(id).then((r) => r?.url && setUrl(r.url)); }, [id]);
  if (!url) return <p className="muted"><small>{t("evidence.saving")}</small></p>;
  const text = `${msg}\n\n${url}`;
  return (
    <div className="ref-actions">
      <span onClick={done}><CopyButton text={text} label={t("chaser.copy")} /></span>
      {email && <a className="cta small" onClick={done} href={`mailto:${email}?subject=${encodeURIComponent(t("chaser.subject"))}&body=${encodeURIComponent(text)}`}>{t("confirm.email")}</a>}
      <a className="cta small ghost" onClick={done} href={`sms:?&body=${encodeURIComponent(text)}`}>{t("chaser.sms")}</a>
    </div>
  );
}

export default function ConfirmRequest({ id, refName, contact, waiting, requestedAt, openedAt, remindedAt, chase }) {
  const { t } = useT();
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const message = url ? t("trust.message", { ref: refName, url }) : "";
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact || "") ? contact : "";

  if (!url) {
    return (
      <div className="pf-confirm">
        {waiting && <p className="pf-meta"><small>{t("confirm.waiting")}</small></p>}
        {waiting && <Chaser id={id} refName={refName} email={email} requestedAt={requestedAt} openedAt={openedAt} remindedAt={remindedAt} chase={chase} t={t} />}
        <button type="button" className="mini" disabled={busy} onClick={async () => {
          setBusy(true); setError("");
          const r = await referenceConfirmLink(id);
          setBusy(false);
          if (r?.url) setUrl(r.url); else setError(r?.error || t("confirm.linkError"));
        }}>{busy ? t("evidence.saving") : waiting ? t("confirm.showLink") : t("confirm.ask")}</button>
        {error && <p className="error"><small>{error}</small></p>}
      </div>
    );
  }
  return (
    <div className="pf-confirm">
      <p className="pf-meta"><small>{t("trust.sendIt", { ref: refName })}</small></p>
      <p className="proof-url"><small>{url}</small></p>
      <div className="ref-actions">
        <CopyButton text={message} label={t("confirm.copyMessage")} />
        {email && <a className="cta small" href={`mailto:${email}?subject=${encodeURIComponent(t("confirm.subject"))}&body=${encodeURIComponent(message)}`}>{t("confirm.email")}</a>}
      </div>
    </div>
  );
}
