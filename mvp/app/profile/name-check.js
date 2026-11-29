"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useT } from "../i18n-provider";
import { checkNameOnPage } from "./actions";

// On the owner's link card, for official pages they don't control (a staff list, media guide, broadcast
// credits, a byline): the server opens the page and looks for their full Passport name.
export default function NameCheck({ id }) {
  const { t } = useT();
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <div className="pf-confirm">
      <p className="pf-meta"><small>{t("trust.nameNudge")}</small></p>
      <button type="button" className="mini" disabled={busy} onClick={async () => {
        setBusy(true); setError("");
        const r = await checkNameOnPage(id);
        setBusy(false);
        if (r?.ok) router.refresh(); else setError(r?.error || t("trust.linkError"));
      }}>{busy ? t("trust.checking") : t("trust.checkName")}</button>
      {error && <p className="error"><small>{error}</small></p>}
    </div>
  );
}
