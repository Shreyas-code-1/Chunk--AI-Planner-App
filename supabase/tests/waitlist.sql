-- Checks 0004 on a throwaway Postgres: psql -v ON_ERROR_STOP=1 -f this file.
begin;
do $$ begin
  if not exists (select from pg_roles where rolname = 'anon') then create role anon; end if;
  if not exists (select from pg_roles where rolname = 'authenticated') then create role authenticated; end if;
end $$;
-- Supabase grants new public tables to anon by default; 0004 must undo that.
alter default privileges in schema public grant all on tables to anon, authenticated;
\ir ../migrations/0004_waitlist.sql

set local role anon;
do $$
declare a uuid; b uuid;
begin
  a := public.join_waitlist(' Kid@Example.com ', '10', 'free', 'a', 'tiktok', true);
  b := public.join_waitlist('kid@example.com', '11', 'pro', 'b', 'other', true);
  assert a <> b, 'a repeat must not return the real id';
  perform public.count_page_event('visit', 'a', 'tiktok');
  perform public.count_page_event('visit', 'a', 'tiktok');
  begin perform public.join_waitlist('x@y.co', '10', null, 'a', 'other', false); assert false, 'age check skipped';
  exception when invalid_parameter_value then null; end;
  begin perform public.join_waitlist('x@y.co', '10', null, 'a', 'other', null); assert false, 'null age accepted';
  exception when invalid_parameter_value then null; end;
  begin perform public.join_waitlist('nope', '10', null, 'a', 'other', true); assert false, 'bad email accepted';
  exception when check_violation then null; end;
  begin perform public.count_page_event('junk', 'a', 'other'); assert false, 'bad event accepted';
  exception when check_violation then null; end;
  begin perform 1 from public.waitlist; assert false, 'anon can read emails';
  exception when insufficient_privilege then null; end;
  begin delete from public.waitlist; assert false, 'anon can delete';
  exception when insufficient_privilege then null; end;
  perform public.leave_waitlist(b);
  perform set_config('t.id', a::text, true);
end $$;
reset role;
do $$ begin
  assert (select count(*) from public.waitlist where email = 'kid@example.com' and grade = '10') = 1, 'one clean row expected';
  assert (select n from public.page_counts where event = 'visit') = 2, 'visits not counted';
  assert (select sum(n) from public.page_counts where event = 'join') = 1, 'repeat join was counted';
end $$;
set local role anon;
select public.leave_waitlist(current_setting('t.id')::uuid);
reset role;
do $$ begin assert (select count(*) from public.waitlist) = 0, 'removal failed'; end $$;
rollback;
\echo waitlist checks passed
