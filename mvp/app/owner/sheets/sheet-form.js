"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { addSheet } from "./actions";

const ERRORS = {
  link: "That isn't a Google Sheets link. Copy the address from the browser bar while the sheet is open.",
  private: "The app couldn't open this sheet. Its owner has to share it as \"Anyone with the link can view\".",
  missing: "That sheet doesn't exist (or was deleted).",
  down: "Google didn't answer in time. Try again in a minute.",
  big: "That sheet is too big to read in one go.",
  columns: "Couldn't find the job title, employer and posting-link columns in this sheet.",
  owner: "Only the site owner can add job sheets.",
  setup: "The database step isn't done yet: run supabase/019_sheet_jobs.sql in Supabase first.",
  db: "The database refused the jobs. Nothing was half-added; try again."
};

function Submit() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending}>{pending ? "Reading the sheet and checking links… (up to a minute)" : "Add jobs from this sheet"}</button>;
}

export default function SheetForm() {
  const [state, action] = useActionState(addSheet, null);
  const c = state?.counts;
  return (
    <form action={action} className="card">
      <label htmlFor="link">Google Sheets link</label>
      <input id="link" name="link" type="url" required placeholder="https://docs.google.com/spreadsheets/d/…" defaultValue={state?.error ? state.link : ""} />
      <p className="muted"><small>New jobs are added straight away. Jobs already in the app are skipped. Contact names, emails and phone numbers are never saved.</small></p>
      <Submit />
      {state?.error && <p className="error">{ERRORS[state.error] || ERRORS.db}</p>}
      {c && (
        <p className="ok">
          Added <strong>{c.added}</strong> · Already in the app {c.already} · Dead links {c.dead} · Not sports {c.notSports} · Closed {c.closed} · No posting link {c.noLink}
          {c.unchecked > 0 && <><br /><small>{c.unchecked} of the added links couldn't be checked (login walls or slow sites); they drop off after 60 days or at their deadline.</small></>}
        </p>
      )}
    </form>
  );
}
