import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { openSheetJobs } from "@/lib/sheet-jobs";
import { CAREER_PATHS } from "@/lib/careers";
import { countryName } from "@/lib/countries";
import SheetForm from "./sheet-form";

// Owner only (supabase/019_sheet_jobs.sql, table app_owners): paste a job-sheet link to add its jobs.
// English only: nobody else ever sees this page. Reading a big sheet and checking its links takes up to a minute.
export const dynamic = "force-dynamic";
export const maxDuration = 60;
export const metadata = { title: "Add a job sheet", robots: { index: false, follow: false } };

const TYPE = { internship: "Internships", full_time: "Full-time", part_time: "Part-time", "": "Type not stated" };

function tally(list, keyOf) {
  const m = new Map();
  for (const j of list) { const k = keyOf(j); m.set(k, (m.get(k) || 0) + 1); }
  return [...m].sort((a, b) => b[1] - a[1]);
}

export default async function SheetsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.is_anonymous) notFound();
  const { data: owner, error } = await supabase.rpc("am_owner");
  if (!error && !owner) notFound();
  const jobs = error ? [] : await openSheetJobs();

  const Block = ({ title, rows }) => (
    <div>
      <h3 className="form-group-title">{title}</h3>
      <ul className="plain-steps">{rows.slice(0, 12).map(([k, n]) => <li key={k}>{k}: <strong>{n}</strong></li>)}</ul>
    </div>
  );

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Owner only</p>
        <h1>Add a job sheet</h1>
        <p className="muted">Paste a public Google Sheet of sports jobs. New jobs go straight into everyone's Jobs tab, sorted into career areas, countries and job types.</p>
      </div>
      {error && <p className="error">Run <code>supabase/019_sheet_jobs.sql</code> in Supabase, then make yourself the owner (the steps are at the top of that file).</p>}
      <SheetForm />
      {jobs.length > 0 && (
        <div className="card">
          <h2>{jobs.length} sheet jobs open now</h2>
          <div className="row">
            <Block title="By career area" rows={tally(jobs, (j) => (j.career_idx === null ? "Other" : CAREER_PATHS[j.career_idx].name))} />
            <Block title="By country" rows={tally(jobs, (j) => (j.country ? countryName(j.country, "en") : "Not stated / remote"))} />
          </div>
          <Block title="By type" rows={tally(jobs, (j) => TYPE[j.job_type] || TYPE[""])} />
        </div>
      )}
    </>
  );
}
