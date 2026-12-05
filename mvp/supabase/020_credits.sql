-- The Assist, part 20: AI credits (5 Dec 2026). Each AI action costs credits in line with what it costs us
-- (lib/billing.js CREDIT_COST): a Goldie answer, resume read or resume bullets = 1, a tailored application = 3,
-- skill-task feedback = 2 (Entry), 3 (Experienced) or 5 (Executive).
-- Free: 20 credits a month. Credit pack: $5 for 100 credits (no monthly reset; they last until used up). Pro: $9 a month for 400 credits a
-- month (Pro was "unlimited" before). School programs stay unlimited.
-- Run once in Supabase: SQL Editor -> New query -> paste all of this -> Run. Safe to run again.
-- Needs 004_payments.sql first. Until this runs, the app counts each credit with the old one-answer function.

-- Pro credits used this month (reset with "used" when the month changes).
alter table public.billing add column if not exists pro_used int not null default 0;

-- Spends p_cost credits: this month's free credits first, then Pro's monthly credits, then bought credits.
-- All or nothing: returns false (and spends nothing) if they don't have enough in total.
create or replace function public.spend_ai_credits(p_user uuid, p_month text, p_free int, p_cost int, p_pro int)
returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  b public.billing%rowtype;
  is_pro boolean;
  free_left int; pro_left int; take_free int; take_pro int; take_pack int;
begin
  if p_cost is null or p_cost < 1 or p_cost > 20 then return false; end if;
  insert into public.billing (user_id, month) values (p_user, p_month) on conflict (user_id) do nothing;
  select * into b from public.billing where user_id = p_user for update;
  if b.month <> p_month then
    update public.billing set month = p_month, used = 0, pro_used = 0 where user_id = p_user;
    b.used := 0; b.pro_used := 0;
  end if;
  -- School programs: unlimited while the program is active.
  if b.program_code is not null and exists (
    select 1 from public.programs pr where pr.code = b.program_code and pr.active_until > now()
  ) then return true; end if;
  is_pro := b.pro_until is not null and b.pro_until > now();
  free_left := greatest(0, p_free - b.used);
  pro_left := case when is_pro then greatest(0, p_pro - b.pro_used) else 0 end;
  if free_left + pro_left + b.pack_credits < p_cost then return false; end if;
  take_free := least(free_left, p_cost);
  take_pro := least(pro_left, p_cost - take_free);
  take_pack := p_cost - take_free - take_pro;
  update public.billing
     set used = used + take_free, pro_used = pro_used + take_pro, pack_credits = pack_credits - take_pack, updated_at = now()
   where user_id = p_user;
  return true;
end;
$$;
revoke all on function public.spend_ai_credits(uuid, text, int, int, int) from public, anon, authenticated;
grant execute on function public.spend_ai_credits(uuid, text, int, int, int) to service_role;

-- A credit pack now adds 100 credits (it was 25 answers). Pro still sets pro_until.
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
  else
    update public.billing set pro_until = p_pro_until, stripe_customer = coalesce(p_customer, stripe_customer),
      stripe_subscription = p_subscription, updated_at = now() where user_id = p_user;
  end if;
  return true;
end;
$$;
revoke all on function public.apply_payment(text, uuid, text, timestamptz, text, text) from public, anon, authenticated;
grant execute on function public.apply_payment(text, uuid, text, timestamptz, text, text) to service_role;
