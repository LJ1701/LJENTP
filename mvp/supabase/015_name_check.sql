-- 015: "Name found on this page" for link proof (run once in Supabase > SQL Editor, after 013_trust.sql).
--
-- For links to pages the owner doesn't control (a team's staff list, a media guide, broadcast credits, an
-- article byline), the server opens the page and looks for the owner's full name. If it's there, the item
-- shows "Name found on <website> · <date>". Only the server's service key writes these columns, after the check.

alter table public.portfolio_items add column if not exists name_found_at timestamptz;
alter table public.portfolio_items add column if not exists name_found_on text not null default '' check (char_length(name_found_on) <= 120);
-- The exact name that was found. If the owner later changes their Passport name, the result no longer shows.
alter table public.portfolio_items add column if not exists name_found_as text not null default '' check (char_length(name_found_as) <= 100);

-- One row per check, so each person gets at most 10 checks a day. No policies: only the server's service key
-- can read or write it.
create table if not exists public.name_checks (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  checked_at timestamptz not null default now()
);
create index if not exists name_checks_user_time on public.name_checks (user_id, checked_at);
alter table public.name_checks enable row level security;
revoke all on public.name_checks from anon, authenticated;

-- The public page also returns "name found" (only while the name found is still the owner's Passport name).
drop function if exists public.public_portfolio(text);
create function public.public_portfolio(code text)
returns table (
  id uuid, kind text, title text, description text, achievement text, url text, file_path text,
  file_name text, file_type text, ref_name text, ref_role text, ref_org text, ref_relation text, ref_contact text,
  confirm_status text, confirmed_at timestamptz, confirm_note text,
  confirmer_domain text, confirmer_kind text, link_verified boolean,
  name_found_on text, name_found_at timestamptz
)
language sql stable security definer set search_path = ''
as $$
  select i.id, i.kind, i.title, i.description, i.achievement, i.url, i.file_path, i.file_name, i.file_type,
         i.ref_name, i.ref_role, i.ref_org, i.ref_relation,
         case when i.show_contact then i.ref_contact else '' end,
         case when i.confirm_status = 'confirmed' then 'confirmed' else '' end,
         case when i.confirm_status = 'confirmed' then i.confirmed_at end,
         case when i.confirm_status = 'confirmed' then i.confirm_note else '' end,
         case when i.confirm_status = 'confirmed' and i.confirmer_kind = 'work' then i.confirmer_domain else '' end,
         case when i.confirm_status = 'confirmed' then i.confirmer_kind else '' end,
         i.link_verified_at is not null,
         case when i.name_found_at is not null and i.name_found_as <> '' and i.name_found_as = p.full_name then i.name_found_on else '' end,
         case when i.name_found_at is not null and i.name_found_as <> '' and i.name_found_as = p.full_name then i.name_found_at end
  from public.portfolio_items i
  join public.sports_profiles p on p.user_id = i.user_id
  where p.is_public and p.public_code = code
  order by i.created_at;
$$;
revoke all on function public.public_portfolio(text) from public;
grant execute on function public.public_portfolio(text) to anon, authenticated;
