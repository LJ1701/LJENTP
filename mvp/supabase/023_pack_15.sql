-- Credit pack: $5 for 15 credits (owner, 6 Dec 2026; was 100). Buy as many as you like; no monthly reset.
-- Run once in Supabase (SQL Editor), AFTER the code change is live (until then the pricing page still says 100).
-- Same as 022_pro_plans.sql's apply_payment, except a pack now adds 15 credits.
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
    update public.billing set pack_credits = pack_credits + 15, stripe_customer = coalesce(p_customer, stripe_customer), updated_at = now() where user_id = p_user;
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
