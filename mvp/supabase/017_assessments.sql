-- 017: "Prove a skill" timed work samples (run once in Supabase > SQL Editor, after 016_credentials.sql). Safe to run again.
--
-- One row per attempt at a task from mvp/lib/assessments.js. The server writes every row with the service key
-- (start time, finish time, the answer, the AI feedback), so a user can't change their own clock or answer
-- after the fact. Users can only READ their own rows. The public page shows an attempt only when its owner
-- switched "Show on my proof page" on AND their public link is on.

create table if not exists public.assessment_attempts (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users (id) on delete cascade,
  task_id       text not null check (char_length(task_id) between 1 and 40),
  attempt       int  not null check (attempt between 1 and 3),
  limit_minutes int  not null check (limit_minutes between 5 and 60),
  started_at    timestamptz not null default now(),
  submitted_at  timestamptz,
  seconds       int check (seconds >= 0),
  over_time     boolean not null default false,
  pastes        int not null default 0 check (pastes between 0 and 1000),
  answer        text not null default '' check (char_length(answer) <= 6000),
  feedback      jsonb,
  is_public     boolean not null default false,
  created_at    timestamptz not null default now(),
  unique (user_id, task_id, attempt)
);
create index if not exists assessment_attempts_user on public.assessment_attempts (user_id, created_at desc);

alter table public.assessment_attempts enable row level security;
drop policy if exists "Read own attempts" on public.assessment_attempts;
create policy "Read own attempts" on public.assessment_attempts for select to authenticated using ((select auth.uid()) = user_id);
-- No insert/update/delete policies: only the server (service key) writes.
revoke insert, update, delete on public.assessment_attempts from anon, authenticated;

-- The public proof page: finished attempts the owner chose to show, for ONE public profile.
-- Never the AI feedback (it's private coaching), never the paste count.
drop function if exists public.public_assessments(text);
create function public.public_assessments(code text)
returns table (id uuid, task_id text, attempt int, limit_minutes int, seconds int, over_time boolean, answer text, submitted_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select a.id, a.task_id, a.attempt, a.limit_minutes, a.seconds, a.over_time, a.answer, a.submitted_at
  from public.assessment_attempts a
  join public.sports_profiles p on p.user_id = a.user_id
  where p.is_public and p.public_code = code and a.is_public and a.submitted_at is not null
  order by a.submitted_at desc;
$$;
revoke all on function public.public_assessments(text) from public;
grant execute on function public.public_assessments(text) to anon, authenticated;
