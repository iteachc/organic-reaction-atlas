-- Adds private quiz progress to the existing Atlas project.
begin;

create table if not exists public.atlas_quiz_attempts (
  user_id uuid not null references auth.users (id) on delete cascade,
  event_id uuid not null,
  question_id text not null check (question_id ~ '^[a-z0-9-]{1,80}$'),
  answer text not null check (char_length(answer) <= 16000),
  correct boolean not null,
  attempt_count integer not null default 1 check (attempt_count > 0),
  last_miss text check (char_length(last_miss) <= 16000),
  answered_at timestamptz not null,
  primary key (user_id, event_id)
);

create index if not exists atlas_quiz_attempt_question
  on public.atlas_quiz_attempts (user_id, question_id, answered_at desc, event_id desc);

create table if not exists public.atlas_quiz_rounds (
  user_id uuid not null references auth.users (id) on delete cascade,
  exam text not null check (exam in ('jee', 'cbse', 'bitsat')),
  state jsonb not null check (jsonb_typeof(state) = 'object' and octet_length(state::text) <= 256000),
  edited_at timestamptz not null,
  version uuid not null,
  primary key (user_id, exam)
);

alter table public.atlas_quiz_attempts enable row level security;
alter table public.atlas_quiz_rounds enable row level security;
revoke all on public.atlas_quiz_attempts, public.atlas_quiz_rounds from public, anon, authenticated;
grant select, insert on public.atlas_quiz_attempts to authenticated;
grant select, insert, update on public.atlas_quiz_rounds to authenticated;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'atlas_quiz_attempts'
                 and policyname = 'atlas_own_quiz_attempts') then
    create policy atlas_own_quiz_attempts on public.atlas_quiz_attempts
      for all to authenticated
      using ((select auth.uid()) = user_id)
      with check ((select auth.uid()) = user_id);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'atlas_quiz_rounds'
                 and policyname = 'atlas_own_quiz_rounds') then
    create policy atlas_own_quiz_rounds on public.atlas_quiz_rounds
      for all to authenticated
      using ((select auth.uid()) = user_id)
      with check ((select auth.uid()) = user_id);
  end if;
end;
$$;

create or replace function public.atlas_quiz_progress()
returns table (question_id text, answer text, correct boolean, count bigint, last_miss text, updated_at timestamptz, version uuid)
language sql stable security invoker set search_path = ''
as $$
  with attempts as (
    select a.* from public.atlas_quiz_attempts a where a.user_id = (select auth.uid())
  ), latest as (
    select distinct on (a.question_id) a.question_id, a.answer, a.correct, a.answered_at, a.event_id
    from attempts a order by a.question_id, a.answered_at desc, a.event_id desc
  ), misses as (
    select distinct on (a.question_id) a.question_id, a.last_miss
    from attempts a where a.last_miss is not null
    order by a.question_id, a.answered_at desc, a.event_id desc
  ), totals as (
    select a.question_id, sum(a.attempt_count) as count from attempts a group by a.question_id
  )
  select l.question_id, l.answer, l.correct, t.count, m.last_miss, l.answered_at, l.event_id
  from latest l join totals t using (question_id) left join misses m using (question_id);
$$;

create or replace function public.atlas_save_quiz_round(
  viewer uuid, exam_key text, round_state jsonb, edited timestamptz, edit_version uuid
) returns void
language plpgsql security invoker set search_path = ''
as $$
begin
  if auth.uid() is null or auth.uid() is distinct from viewer then
    raise exception 'Sign-in required' using errcode = '42501';
  end if;
  insert into public.atlas_quiz_rounds as r (user_id, exam, state, edited_at, version)
  values (viewer, exam_key, round_state, edited, edit_version)
  on conflict (user_id, exam) do update
    set state = excluded.state, edited_at = excluded.edited_at, version = excluded.version
    where (excluded.edited_at, excluded.version) > (r.edited_at, r.version);
end;
$$;

revoke all on function public.atlas_quiz_progress() from public, anon, authenticated;
revoke all on function public.atlas_save_quiz_round(uuid, text, jsonb, timestamptz, uuid) from public, anon, authenticated;
grant execute on function public.atlas_quiz_progress() to authenticated;
grant execute on function public.atlas_save_quiz_round(uuid, text, jsonb, timestamptz, uuid) to authenticated;

-- Let a second open device refresh when the account writes a new result.
do $$
declare
  table_name text;
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    foreach table_name in array array['atlas_quiz_attempts', 'atlas_quiz_rounds'] loop
      if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime'
                    and schemaname = 'public' and tablename = table_name) then
        execute format('alter publication supabase_realtime add table public.%I', table_name);
      end if;
    end loop;
  end if;
end;
$$;
commit;
