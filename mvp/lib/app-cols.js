// Columns the tracker reads (lib + page share them). JOB_LINK_COLS need supabase/026_job_proof_links.sql.
export const APP_COLS = "id, title, company, url, status, applied_at, follow_up_on, credited";
export const JOB_LINK_COLS = "link_code, opens, opened_at";
