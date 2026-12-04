"use client";
import { useEffect, useState } from "react";
import { useT } from "../i18n-provider";

// The Prove tab holds two sections: Evidence (files, links, references, credentials) and Skill tasks
// ("Prove a skill"). Both are already on the page; this shows one and hides the other, and keeps the choice
// in the address (?sec=tasks) so links and the Back button land on the right one.
export default function ProveSwitch({ initial = "evidence" }) {
  const { t } = useT();
  const [sec, setSec] = useState(initial);
  // A fresh page from the server (after a save) brings its own choice: show that one.
  useEffect(() => { setSec(initial); show(initial); }, [initial]);
  function show(next) {
    document.querySelectorAll("[data-prove-sec]").forEach((el) => { el.hidden = el.dataset.proveSec !== next; });
  }
  function pick(next) {
    setSec(next);
    show(next);
    const url = new URL(window.location.href);
    if (next === "tasks") url.searchParams.set("sec", "tasks"); else url.searchParams.delete("sec");
    window.history.replaceState(window.history.state, "", url);
  }
  return (
    <div className="prove-switch" role="group" aria-label={t("tabs.proveTitle")}>
      {["evidence", "tasks"].map((k) => (
        <button key={k} type="button" className={k === sec ? "mini" : "ghost mini"} aria-pressed={k === sec} onClick={() => pick(k)}>
          {t(`tabs.${k}`)}
        </button>
      ))}
    </div>
  );
}
