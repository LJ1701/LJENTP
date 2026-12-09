-- The Assist, part 26: a proof link for each application (8 Dec 2026).
-- Each tracked application gets a short code. The user pastes /p/<their code>?a=<this code> into that
-- application on any job board; when the employer opens it, the tracker shows "Employer opened your proof".
-- Run once in Supabase: SQL Editor -> New query -> paste all of this -> Run. Safe to run again.
-- Needs 022_pro_plans.sql first. Until this runs, the tracker works as before, without the per-job links.

alter table public.applications add column if not exists link_code text not null default substr(md5(random()::text || clock_timestamp()::text), 1, 8);
create unique index if not exists applications_link_code on public.applications (link_code);
alter table public.applications add column if not exists opens int not null default 0;
alter table public.applications add column if not exists opened_at timestamptz;      -- first time the employer opened it
alter table public.applications add column if not exists last_opened_at timestamptz;
