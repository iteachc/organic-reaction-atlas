-- Run as the project owner in a dedicated Atlas Supabase project's SQL editor.
begin;

create table if not exists public.atlas_reviews (
  user_id uuid not null references auth.users (id) on delete cascade,
  reaction_key text not null check (char_length(reaction_key) between 1 and 1500),
  saved boolean not null default false,
  note text not null default '' check (char_length(note) <= 20000),
  picture_path text,
  primary key (user_id, reaction_key),
  check (picture_path is null or picture_path like user_id::text || '/%')
);

create table if not exists public.atlas_tester_interest (
  user_id uuid primary key references auth.users (id) on delete cascade,
  opted_in boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.atlas_reviews enable row level security;
alter table public.atlas_tester_interest enable row level security;

revoke all on public.atlas_reviews, public.atlas_tester_interest from public, anon, authenticated;
grant select, insert, update on public.atlas_reviews, public.atlas_tester_interest to authenticated;

drop policy if exists atlas_own_reviews on public.atlas_reviews;
create policy atlas_own_reviews on public.atlas_reviews
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists atlas_own_tester_interest on public.atlas_tester_interest;
create policy atlas_own_tester_interest on public.atlas_tester_interest
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'atlas-review-pictures', 'atlas-review-pictures', false, 10485760,
  array['image/jpeg','image/png','image/webp','image/avif','image/gif','image/heic','image/heif','image/bmp']
)
on conflict (id) do update
set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists atlas_read_own_pictures on storage.objects;
create policy atlas_read_own_pictures on storage.objects
  for select to authenticated
  using (bucket_id = 'atlas-review-pictures' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists atlas_add_own_pictures on storage.objects;
create policy atlas_add_own_pictures on storage.objects
  for insert to authenticated
  with check (bucket_id = 'atlas-review-pictures' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists atlas_remove_own_pictures on storage.objects;
create policy atlas_remove_own_pictures on storage.objects
  for delete to authenticated
  using (bucket_id = 'atlas-review-pictures' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- Lock the account's reaction row while merging partial changes from different devices.
create or replace function public.atlas_patch_review(
  viewer uuid, item_key text, changes jsonb, fill_only boolean default false
) returns jsonb
language plpgsql
security invoker
set search_path = ''
as $$
declare
  account_id uuid := auth.uid();
  previous_path text;
  updated public.atlas_reviews%rowtype;
begin
  if account_id is null or account_id is distinct from viewer then
    raise exception 'Sign-in required' using errcode = '42501';
  end if;

  insert into public.atlas_reviews (user_id, reaction_key)
  values (account_id, item_key)
  on conflict do nothing;

  select picture_path into previous_path
  from public.atlas_reviews
  where user_id = account_id and reaction_key = item_key
  for update;

  update public.atlas_reviews
  set saved = case
        when not (changes ? 'saved') then saved
        when fill_only then saved or (changes->>'saved')::boolean
        else (changes->>'saved')::boolean
      end,
      note = case
        when not (changes ? 'note') or (fill_only and note <> '') then note
        else changes->>'note'
      end,
      picture_path = case
        when not (changes ? 'picture_path') or (fill_only and picture_path is not null) then picture_path
        else changes->>'picture_path'
      end
  where user_id = account_id and reaction_key = item_key
  returning * into updated;
  return jsonb_build_object('review', to_jsonb(updated), 'previous_path', previous_path);
end;
$$;

revoke all on function public.atlas_patch_review(uuid, text, jsonb, boolean) from public, anon, authenticated;
grant execute on function public.atlas_patch_review(uuid, text, jsonb, boolean) to authenticated;

-- Only account-owned, non-email review rows enter the realtime publication.
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables
       where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'atlas_reviews') then
    alter publication supabase_realtime add table public.atlas_reviews;
  end if;
end;
$$;
commit;

-- Owner only. Run separately in the SQL editor when you need the opt-in list.
-- select u.email, i.updated_at
-- from public.atlas_tester_interest i join auth.users u on u.id = i.user_id
-- where i.opted_in order by i.updated_at desc;
