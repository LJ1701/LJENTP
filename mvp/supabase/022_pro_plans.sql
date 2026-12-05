-- Pro plans and Pro features (5 Dec 2026). Run once in Supabase (SQL Editor), after 021_proof_views.sql.
-- 1. Plans: monthly $30, student $10 (while a student), 3-month search $75, year $280.
-- 2. Student check: a one-time link sent to the school email proves the student still has it (yearly).
-- 3. Confirmation chaser: when a confirm link was made, when the reference first opened it, last reminder.
-- 4. Application tracker and hire report.

-- 1. Which plan someone is on, and when their school email was last proven.
alter table public.billing add column if not exists plan text not null default '';
alter table public.billing add column if not exists student_verified_at timestamptz;

-- Passes (3 months, a year) are one payment that sets pro_until; they don't renew on their own.
create or replace function public.apply_payment(
  p_session text, p_user uuid, p_kind text, p_pro_until timestamptz, p_customer text, p_subscription text
)
returns boolean
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.payments (session_id, user_id, kind) values (p_session, p_user, p_kind) on conflict do nothing;
  if not found then return false; end if;   -- already applied
  insert into public.billing (user_id) values (p_user) on conflict (user_id) do nothing;
  if p_kind = 'pack' then
    update public.billing set pack_credits = pack_credits + 100, stripe_customer = coalesce(p_customer, stripe_customer), updated_at = now() where user_id = p_user;
  elsif p_kind in ('quarter', 'year') then
    -- A pass adds its time on top of any Pro time already paid for.
    update public.billing set pro_until = greatest(coalesce(pro_until, now()), now()) + (p_pro_until - now()),
      plan = p_kind, stripe_customer = coalesce(p_customer, stripe_customer), updated_at = now() where user_id = p_user;
  else
    update public.billing set pro_until = p_pro_until, stripe_customer = coalesce(p_customer, stripe_customer),
      stripe_subscription = p_subscription, plan = case when p_kind = 'student' then 'student' else 'monthly' end,
      updated_at = now() where user_id = p_user;
  end if;
  return true;
end;
$$;
revoke all on function public.apply_payment(text, uuid, text, timestamptz, text, text) from public, anon, authenticated;
grant execute on function public.apply_payment(text, uuid, text, timestamptz, text, text) to service_role;

-- 2. Student check: the hash of a one-time code that only the link in the school email carries.
create table if not exists public.student_checks (
  user_id uuid primary key references auth.users(id) on delete cascade,
  code_hash text not null,
  expires_at timestamptz not null
);
alter table public.student_checks enable row level security;   -- server (service key) only

-- 3. Confirmation chaser.
alter table public.portfolio_items add column if not exists confirm_requested_at timestamptz;
alter table public.portfolio_items add column if not exists confirm_opened_at timestamptz;
alter table public.portfolio_items add column if not exists reminded_at timestamptz;

-- 4. Application tracker: one row per application; "hired" can credit the references who confirmed work.
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  company text not null default '' check (char_length(company) <= 120),
  url text not null default '' check (char_length(url) <= 500),
  status text not null default 'applied' check (status in ('applied', 'interview', 'offer', 'hired', 'rejected')),
  applied_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  follow_up_on date,
  credited uuid[] not null default '{}'   -- portfolio_items (confirmed references) credited with this hire
);
create index if not exists applications_user on public.applications (user_id, applied_at desc);
alter table public.applications enable row level security;
drop policy if exists "own applications" on public.applications;
create policy "own applications" on public.applications for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- The hires on a public proof page, with the people who assisted (confirmed references only).
create or replace function public.public_hires(code text)
returns table (title text, company text, hired_at timestamptz, assisters jsonb)
language sql stable security definer set search_path = ''
as $$
  select a.title, a.company, a.updated_at,
         coalesce((select jsonb_agg(jsonb_build_object('name', i.ref_name, 'role', i.ref_role, 'org', i.ref_org))
                   from public.portfolio_items i
                   where i.id = any(a.credited) and i.user_id = a.user_id and i.confirm_status = 'confirmed'), '[]'::jsonb)
  from public.applications a
  join public.sports_profiles p on p.user_id = a.user_id
  where p.public_code = code and p.is_public and a.status = 'hired'
  order by a.updated_at desc
  limit 5;
$$;
revoke all on function public.public_hires(text) from public;
grant execute on function public.public_hires(text) to anon, authenticated;
