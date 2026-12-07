-- Proof link views (5 Dec 2026). One row each time someone other than the owner opens a public proof page.
-- Stores only when, which website the visitor came from (its host, e.g. "teamworkonline.com") and their
-- country (from Vercel). Never an IP address, a browser fingerprint or who the visitor is.
-- Only the server's service key reads or writes it (row level security on, no policies).
create table if not exists public.proof_views (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  viewed_at timestamptz not null default now(),
  source text not null default '',
  country text not null default ''
);
create index if not exists proof_views_user_time on public.proof_views (user_id, viewed_at desc);
alter table public.proof_views enable row level security;
