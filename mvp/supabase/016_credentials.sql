-- 016: "Credential" portfolio items (run once in Supabase > SQL Editor, after 015_name_check.sql). Safe to run again.
--
-- A credential is the owner's own claim: its name (title), the issuer and an optional number and link.
-- The Assist never marks it "verified". For BOC and NSCA, the page links to the issuer's public registry
-- (mvp/lib/credentials.js) so an employer can look it up. For any other issuer, the issuer's name goes in ref_org.

-- Allow the new kind. The kind check was created without a name in 006_portfolio.sql, so find it by its text.
do $$
declare c text;
begin
  for c in
    select conname from pg_constraint
    where conrelid = 'public.portfolio_items'::regclass and contype = 'c'
      and pg_get_constraintdef(oid) like '%kind%''file''%''link''%''reference''%'
      and pg_get_constraintdef(oid) not like '%confirmer_kind%'
  loop
    execute format('alter table public.portfolio_items drop constraint %I', c);
  end loop;
end $$;
alter table public.portfolio_items add constraint portfolio_items_kind_check
  check (kind in ('file', 'link', 'reference', 'credential'));

alter table public.portfolio_items add column if not exists cred_issuer text not null default ''
  check (cred_issuer in ('', 'boc', 'nsca', 'other'));
alter table public.portfolio_items add column if not exists cred_id text not null default ''
  check (char_length(cred_id) <= 40);

-- The public page also returns the issuer and number.
drop function if exists public.public_portfolio(text);
create function public.public_portfolio(code text)
returns table (
  id uuid, kind text, title text, description text, achievement text, url text, file_path text,
  file_name text, file_type text, ref_name text, ref_role text, ref_org text, ref_relation text, ref_contact text,
  confirm_status text, confirmed_at timestamptz, confirm_note text,
  confirmer_domain text, confirmer_kind text, link_verified boolean,
  name_found_on text, name_found_at timestamptz,
  cred_issuer text, cred_id text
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
         case when i.name_found_at is not null and i.name_found_as <> '' and i.name_found_as = p.full_name then i.name_found_at end,
         i.cred_issuer, i.cred_id
  from public.portfolio_items i
  join public.sports_profiles p on p.user_id = i.user_id
  where p.is_public and p.public_code = code
  order by i.created_at;
$$;
revoke all on function public.public_portfolio(text) from public;
grant execute on function public.public_portfolio(text) to anon, authenticated;
