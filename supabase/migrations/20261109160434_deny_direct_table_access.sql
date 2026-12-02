begin;

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'attempts',
    'course_drafts',
    'course_versions',
    'discord_outbox',
    'enrollments',
    'issued_certificates',
    'learning_events',
    'legal_acceptances',
    'lesson_drafts',
    'profiles',
    'progress',
    'quiz_sessions',
    'submissions',
    'used_link_nonces',
    'verified_track_completions'
  ] loop
    execute format(
      'revoke all on table public.%I from anon, authenticated',
      table_name
    );
    execute format(
      'drop policy if exists "Deny direct client access" on public.%I',
      table_name
    );
    execute format(
      'create policy "Deny direct client access" on public.%I for all to anon, authenticated using (false) with check (false)',
      table_name
    );
  end loop;
end
$$;

notify pgrst, 'reload schema';

commit;
