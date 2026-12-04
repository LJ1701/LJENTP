-- The Assist, part 19: jobs imported from public job sheets (Google Sheets) by the site owner.
-- The owner pastes a sheet link on /owner/sheets; new jobs are added at once, and a job already in the app
-- (same posting link, or same company + title + location) is skipped, so there are never duplicates.
-- Run once in Supabase: SQL Editor -> New query -> paste all of this -> Run. Safe to run again.
--
-- Then make yourself the owner (one time, in a NEW query, with your own sign-in email; don't save it in git):
--   insert into public.app_owners (user_id) select id from auth.users where email = 'you@example.com';

-- Who may use owner-only pages. Nobody can read or change this table through the app.
create table if not exists public.app_owners (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.app_owners enable row level security;

create or replace function public.am_owner()
returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.app_owners o where o.user_id = auth.uid()); $$;
revoke all on function public.am_owner() from public;
grant execute on function public.am_owner() to authenticated;

create table if not exists public.sheet_jobs (
  id          uuid primary key default gen_random_uuid(),
  job_key     text not null unique,   -- the posting's own ID or cleaned link (lib/sheet-jobs.js jobKey)
  match_key   text not null unique,   -- company + title + location, lowercased
  title       text not null check (char_length(title) between 1 and 200),
  company     text not null check (char_length(company) between 1 and 160),
  location    text not null default '' check (char_length(location) <= 200),
  country     text not null default '' check (country = '' or country ~ '^[A-Z]{2}$'),
  work_mode   text not null default '' check (work_mode in ('', 'remote', 'hybrid', 'onsite')),
  job_type    text not null default '' check (job_type in ('', 'internship', 'full_time', 'part_time')),
  career_idx  int check (career_idx between 0 and 7),   -- lib/careers.js CAREER_PATHS, null = other
  area        text not null default '' check (char_length(area) <= 200),  -- the sheet's own sector / function
  posting_url text not null check (char_length(posting_url) <= 600 and posting_url ~* '^https?://'),
  link_ok     boolean,                -- true = opened fine, null = couldn't check (e.g. needs a login)
  deadline    date,
  posted      date,
  sheet_id    text not null default '', -- which sheet it came from (never shown)
  added_at    timestamptz not null default now(),
  expires_at  timestamptz not null default now() + interval '60 days'
);
create index if not exists sheet_jobs_open on public.sheet_jobs (expires_at, added_at desc);

-- Private table: no direct reads or writes. The owner adds rows through add_sheet_jobs; everyone reads
-- open jobs through open_sheet_jobs.
alter table public.sheet_jobs enable row level security;

-- Adds jobs, skipping any that would repeat one already stored. Returns how many were really added.
create or replace function public.add_sheet_jobs(rows jsonb)
returns int
language plpgsql security definer set search_path = ''
as $$
declare added int;
begin
  if not public.am_owner() then raise exception 'owner only'; end if;
  insert into public.sheet_jobs (job_key, match_key, title, company, location, country, work_mode, job_type,
                                 career_idx, area, posting_url, link_ok, deadline, posted, sheet_id)
  select r->>'job_key', r->>'match_key', r->>'title', r->>'company', coalesce(r->>'location', ''),
         coalesce(r->>'country', ''), coalesce(r->>'work_mode', ''), coalesce(r->>'job_type', ''),
         (r->>'career_idx')::int, coalesce(r->>'area', ''), r->>'posting_url', (r->>'link_ok')::boolean,
         (r->>'deadline')::date, (r->>'posted')::date, coalesce(r->>'sheet_id', '')
  from jsonb_array_elements(rows) r
  on conflict do nothing;
  get diagnostics added = row_count;
  return added;
end;
$$;
revoke all on function public.add_sheet_jobs(jsonb) from public;
grant execute on function public.add_sheet_jobs(jsonb) to authenticated;

-- Which of these keys are already stored (so the owner page can say "already in the app").
create or replace function public.sheet_job_keys(keys text[])
returns setof text
language sql stable security definer set search_path = ''
as $$
  select k from unnest(keys) k
  where public.am_owner() and exists (select 1 from public.sheet_jobs s where s.job_key = k or s.match_key = k);
$$;
revoke all on function public.sheet_job_keys(text[]) from public;
grant execute on function public.sheet_job_keys(text[]) to authenticated;

-- Open jobs for the Jobs tab: not expired, deadline not passed. Never returns sheet_id.
create or replace function public.open_sheet_jobs()
returns table (id uuid, job_key text, title text, company text, location text, country text, work_mode text,
               job_type text, career_idx int, area text, posting_url text, deadline date, posted date, added_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select s.id, s.job_key, s.title, s.company, s.location, s.country, s.work_mode, s.job_type, s.career_idx, s.area,
         s.posting_url, s.deadline, s.posted, s.added_at
  from public.sheet_jobs s
  where s.expires_at > now() and (s.deadline is null or s.deadline >= current_date)
  order by coalesce(s.posted, s.added_at::date) desc
  limit 2000;
$$;
revoke all on function public.open_sheet_jobs() from public;
grant execute on function public.open_sheet_jobs() to anon, authenticated;
