-- 018: career levels (run once in Supabase > SQL Editor, after 017_assessments.sql). Safe to run again.
--
-- 1. sports_profiles.career_level: the level the user picked or the résumé suggested ('' = not set yet).
--    "Prove a skill" uses it to show Entry, Experienced or Executive tasks first.
-- 2. Executive tasks ask for up to ~950 words, so a stored answer may now be 12,000 characters (was 6,000).

alter table public.sports_profiles add column if not exists career_level text not null default '';
alter table public.sports_profiles drop constraint if exists sports_profiles_career_level_check;
alter table public.sports_profiles add constraint sports_profiles_career_level_check
  check (career_level in ('', 'entry', 'experienced', 'executive'));

alter table public.assessment_attempts drop constraint if exists assessment_attempts_answer_check;
alter table public.assessment_attempts add constraint assessment_attempts_answer_check
  check (char_length(answer) <= 12000);
