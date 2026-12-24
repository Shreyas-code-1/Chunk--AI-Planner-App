-- Waitlist and anonymous page counts for the marketing landing page.
--
-- Visitors are not signed in, so there is no auth.uid() to scope a policy to.
-- Both tables have RLS on with no policies and no grants: nobody can read or
-- write them directly with the public key. The three functions below are the
-- only way in.
--
-- Not applied automatically: run by hand from the Supabase dashboard. It does
-- not depend on 0002 or 0003.

create table waitlist (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique
             check (length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  grade      text not null check (grade in ('9', '10', '11', '12', 'college', 'parent', 'other')),
  -- What they said they would pick. Not a purchase.
  plan       text check (plan in ('free', 'pro')),
  headline   text not null check (headline in ('a', 'b', 'c')),
  source     text not null check (source in ('tiktok', 'instagram', 'youtube', 'other')),
  created_at timestamptz not null default now()
);

create table page_counts (
  day      date not null default current_date,
  event    text not null check (event in ('visit', 'cut', 'plan_free', 'plan_pro', 'join')),
  headline text not null check (headline in ('a', 'b', 'c')),
  source   text not null check (source in ('tiktok', 'instagram', 'youtube', 'other')),
  n        integer not null default 0,
  primary key (day, event, headline, source)
);

alter table waitlist enable row level security;
alter table page_counts enable row level security;
revoke all on waitlist, page_counts from public, anon, authenticated;

create function count_page_event(p_event text, p_headline text, p_source text)
returns void language sql security definer set search_path = '' as $$
  insert into public.page_counts as c (event, headline, source, n)
  values (p_event, p_headline, p_source, 1)
  on conflict (day, event, headline, source) do update set n = c.n + 1;
$$;

-- Returns the id the browser keeps so the visitor can remove themselves. An
-- address already on the list gets an unrelated id, so the answer never reveals
-- who has joined.
create function join_waitlist(
  p_email text, p_grade text, p_plan text, p_headline text, p_source text, p_is_13 boolean
)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  new_id uuid;
begin
  if p_is_13 is distinct from true then
    raise exception 'age_check_required' using errcode = '22023';
  end if;
  -- shortcut: one limit for everyone, so a flood blocks real signups too; add a
  -- per-visitor limit or a captcha if that ever happens.
  if (select count(*) from public.waitlist where created_at > now() - interval '1 hour') >= 500 then
    raise exception 'too_many_signups' using errcode = '54000';
  end if;
  insert into public.waitlist (email, grade, plan, headline, source)
  values (lower(btrim(p_email)), p_grade, p_plan, p_headline, p_source)
  on conflict (email) do nothing
  returning id into new_id;
  if new_id is not null then
    perform public.count_page_event('join', p_headline, p_source);
  end if;
  return coalesce(new_id, gen_random_uuid());
end;
$$;

create function leave_waitlist(p_id uuid)
returns void language sql security definer set search_path = '' as $$
  delete from public.waitlist where id = p_id;
$$;

revoke all on function count_page_event(text, text, text) from public;
revoke all on function join_waitlist(text, text, text, text, text, boolean) from public;
revoke all on function leave_waitlist(uuid) from public;
grant execute on function count_page_event(text, text, text) to anon, authenticated;
grant execute on function join_waitlist(text, text, text, text, text, boolean) to anon, authenticated;
grant execute on function leave_waitlist(uuid) to anon, authenticated;
