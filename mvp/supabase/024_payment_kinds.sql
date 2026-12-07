-- Fix (6 Dec 2026): the payments table only accepted 'pack' and 'pro' (004_payments.sql), so a student,
-- 3-month or year payment (022_pro_plans.sql) was charged but never applied. Allow every kind the app sells.
alter table public.payments drop constraint if exists payments_kind_check;
alter table public.payments add constraint payments_kind_check check (kind in ('pack', 'pro', 'student', 'quarter', 'year'));
