-- The Assist, part 25: Pro features for everyone, with limits (owner, 8 Dec 2026).
-- Guests (no account) get 1 try of some features ever; free accounts get a few a month; Pro has no limit.
-- The numbers live in lib/limits.js. This table only counts uses.
-- Run once in Supabase: SQL Editor -> New query -> paste all of this -> Run. Safe to run again.
-- Until this runs, free accounts and guests can't use the Pro features (the same as before).

create table if not exists public.feature_uses (
  user_id uuid not null references auth.users (id) on delete cascade,
  feature text not null,
  period text not null,            -- a month like '2026-12', or 'ever' for guests
  uses int not null default 0,
  primary key (user_id, feature, period)
);
alter table public.feature_uses enable row level security;
-- No policies: only the server (service role) reads or writes it.

-- Uses one try of a feature if there is one left. Returns false (and counts nothing) once the limit is reached.
create or replace function public.use_feature(p_user uuid, p_feature text, p_period text, p_limit int)
returns boolean
language plpgsql security definer set search_path = ''
as $$
declare n int;
begin
  if p_limit is null or p_limit < 1 then return false; end if;
  insert into public.feature_uses (user_id, feature, period) values (p_user, p_feature, p_period) on conflict do nothing;
  select uses into n from public.feature_uses where user_id = p_user and feature = p_feature and period = p_period for update;
  if n >= p_limit then return false; end if;
  update public.feature_uses set uses = uses + 1 where user_id = p_user and feature = p_feature and period = p_period;
  return true;
end;
$$;
revoke all on function public.use_feature(uuid, text, text, int) from public, anon, authenticated;
grant execute on function public.use_feature(uuid, text, text, int) to service_role;
