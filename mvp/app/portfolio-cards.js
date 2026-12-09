// Portfolio items as cards: files, links and references the user added themselves. Used on the Passport
// (with a remove button) and on the public proof page (read-only). Server component: it gets t() from the page.
// A reference can confirm through a private link (supabase/007_reference_confirm.sql); the owner sees every
// answer, the public page only "confirmed" ones.
import ConfirmRequest from "./profile/confirm-request";
import LinkProof from "./profile/link-proof";
import NameCheck from "./profile/name-check";
import { isSelfHost } from "@/lib/trust";
import { ISSUERS, issuerName } from "@/lib/credentials";

const hostOf = (url) => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return url; } };
const fileKind = (type) => (type.startsWith("image/") ? "image" : type.startsWith("video/") ? "video" : "pdf");
const ICON = { image: "🖼", video: "🎬", pdf: "📄", link: "🔗", reference: "👤", credential: "🎓" };

// How much this item has been checked (supabase/013_trust.sql). Shown on every card, so an employer can tell
// "added by the owner" from "a named person confirmed it from a work email".
// "Name found" (015_name_check.sql) only counts while the name found is still the owner's Passport name. The
// public page gets it already filtered by the database; the owner's page checks name_found_as here.
const nameFound = (it, ownerName) => (it.kind === "link" || it.kind === "credential") && !!it.name_found_on && !!it.name_found_at
  && (it.name_found_as === undefined || it.name_found_as === ownerName);

function TrustLine({ it, t, ownerName, owner, lang }) {
  const verifiedLink = it.kind === "link" && (it.link_verified || !!it.link_verified_at);
  if (it.kind === "reference") {
    if (it.confirm_status !== "confirmed") return owner ? null : <p className="trust trust-1"><small>{t("trust.namedBy", { name: ownerName })}</small></p>;
    const how = it.confirmer_kind === "work" ? t("trust.workEmail", { domain: it.confirmer_domain || "" })
      : it.confirmer_kind === "personal" ? t("trust.personalEmail") : t("trust.emailNotChecked");
    return <p className={`trust ${it.confirmer_kind === "work" ? "trust-4" : "trust-2"}`}><small>{how}</small></p>;
  }
  if (it.kind === "credential") {
    // 016_credentials.sql: never "verified" here. For BOC and NSCA the employer gets the issuer's own lookup.
    const iss = ISSUERS[it.cred_issuer];
    // A certificate link where the owner's full name was found beats "not checked" (015_name_check.sql).
    if (nameFound(it, ownerName)) {
      const date = new Date(it.name_found_at).toLocaleDateString(lang);
      return <p className="trust trust-3"><small>✓ {t(owner ? "trust.nameFoundYou" : "trust.nameFound", { name: ownerName, domain: it.name_found_on, date })}{iss && <> · <a href={iss.lookup} target="_blank" rel="noopener noreferrer">{t("trust.credLookup", { issuer: iss.name })} ↗</a></>}</small></p>;
    }
    if (!iss) return <p className="trust trust-2"><small>{owner ? t("trust.addedByYou") : t("trust.addedBy", { name: ownerName })}</small></p>;
    return <p className="trust trust-2"><small>{t(owner ? "trust.credCheckYou" : "trust.credCheck", { issuer: iss.name })}{" "}
      <a href={iss.lookup} target="_blank" rel="noopener noreferrer">{t("trust.credLookup", { issuer: iss.name })} ↗</a></small></p>;
  }
  if (verifiedLink) return <p className="trust trust-3"><small>✓ {owner ? t("trust.linkVerifiedYou") : t("trust.linkVerified", { name: ownerName })}</small></p>;
  if (nameFound(it, ownerName)) {
    const date = new Date(it.name_found_at).toLocaleDateString(lang);
    return <p className="trust trust-3"><small>✓ {t(owner ? "trust.nameFoundYou" : "trust.nameFound", { name: ownerName, domain: it.name_found_on, date })}</small></p>;
  }
  return <p className="trust trust-2"><small>{owner ? t("trust.addedByYou") : t("trust.addedBy", { name: ownerName })}</small></p>;
}

function Card({ it, url, t, removeAction, lang, ownerName, chase }) {
  const fk = it.kind === "file" ? fileKind(it.file_type) : it.kind;
  const title = it.kind === "reference" ? it.ref_name : it.title || (it.kind === "link" ? hostOf(it.url) : it.file_name);
  const href = it.kind === "link" || (it.kind === "credential" && it.url) ? it.url : it.kind === "file" ? url : null;
  const who = [it.ref_role, it.ref_org].filter(Boolean).join(", ");
  return (
    <li className="pf-card" id={`item-${it.id}`}>
      {it.kind === "file" && fk === "image" && url && <a href={url} target="_blank" rel="noopener noreferrer" className="pf-thumb"><img src={url} alt="" loading="lazy" /></a>}
      <div className="pf-body">
        <p className="pf-kind"><span aria-hidden="true">{ICON[fk]}</span> {t(`evidence.kind.${it.kind}`)}</p>
        <p className="pf-title">
          {href ? <a href={href} target="_blank" rel="noopener noreferrer nofollow ugc">{title} ↗</a> : <strong>{title}</strong>}
        </p>
        {it.kind === "reference" && (who || it.ref_relation || it.ref_contact) && (
          <p className="pf-meta">{who}{who && it.ref_relation && " · "}{it.ref_relation}
            {it.ref_contact && <> · {it.ref_contact}{it.show_contact === false && ` (${t("evidence.private")})`}</>}</p>
        )}
        {it.kind === "link" && it.title && <p className="pf-meta">{hostOf(it.url)}</p>}
        {it.kind === "credential" && (
          <p className="pf-meta">{issuerName(it)}{it.cred_id && <> · {t("evidence.credNo", { id: it.cred_id })}</>}{it.url && <> · {hostOf(it.url)}</>}</p>
        )}
        {it.kind === "credential" && it.file_path && (url
          ? <p className="pf-meta"><a href={url} target="_blank" rel="noopener noreferrer">📄 {t("evidence.credFileOpen")} ↗</a> <small>· {t(removeAction ? "trust.credFileYou" : "trust.credFile", { name: ownerName })}</small></p>
          : <p className="pf-meta"><small>{t("evidence.fileUnavailable")}</small></p>)}
        {it.description && <p className="pf-desc">{it.description}</p>}
        {it.achievement && <p className="pf-shows"><small>{t("evidence.shows")} &ldquo;{it.achievement}&rdquo;</small></p>}
        {it.kind === "file" && !url && <p className="pf-meta"><small>{t("evidence.fileUnavailable")}</small></p>}
        {it.kind === "reference" && it.confirm_status === "confirmed" && (
          <div className="pf-confirmed">
            <p className="ok"><small>✓ {t("confirm.confirmedBy", { ref: it.ref_name })}{it.confirmed_at && ` · ${new Date(it.confirmed_at).toLocaleDateString(lang)}`}</small></p>
            {it.confirm_note && <p className="pf-desc">&ldquo;{it.confirm_note}&rdquo;</p>}
          </div>
        )}
        <TrustLine it={it} t={t} ownerName={ownerName} owner={!!removeAction} lang={lang} />
        {(it.kind === "link" || (it.kind === "credential" && it.url)) && removeAction && !it.link_verified_at && !nameFound(it, ownerName) && !isSelfHost(it.url) && <NameCheck id={it.id} />}
        {it.kind === "link" && removeAction && !it.link_verified_at && <LinkProof id={it.id} />}
        {it.kind === "reference" && it.confirm_status === "declined" && removeAction && (
          <p className="error"><small>{t("confirm.declinedBy", { ref: it.ref_name })}</small></p>
        )}
        {it.kind === "reference" && !it.confirm_status && removeAction && "confirm_token" in it && (
          <ConfirmRequest id={it.id} refName={it.ref_name} contact={it.ref_contact} waiting={!!it.confirm_token} requestedAt={it.confirm_requested_at} openedAt={it.confirm_opened_at} remindedAt={it.reminded_at} chase={chase} />
        )}
      </div>
      {removeAction && (
        <form action={removeAction} className="pf-remove">
          <input type="hidden" name="id" value={it.id} />
          <button type="submit" className="ghost mini" aria-label={t("evidence.remove")} title={t("evidence.remove")}>×</button>
        </form>
      )}
    </li>
  );
}

export default function PortfolioCards({ items, urls = {}, t, removeAction, lang = "en", ownerName = "", chase = null }) {
  if (!items || !items.length) return null;
  // Checked items first (work-account confirmation, then verified link), so the strongest proof is seen first.
  const rank = (it) => (it.kind === "reference" && it.confirm_status === "confirmed" && it.confirmer_kind === "work" ? 0
    : it.kind === "link" && (it.link_verified || it.link_verified_at) ? 1
    : nameFound(it, ownerName) ? 2 : 3);
  const sorted = [...items].sort((a, b) => rank(a) - rank(b));
  return (
    <ul className="pf-grid">
      {sorted.map((it) => <Card key={it.id} it={it} url={urls[it.file_path]} t={t} removeAction={removeAction} lang={lang} ownerName={ownerName} chase={chase} />)}
    </ul>
  );
}
