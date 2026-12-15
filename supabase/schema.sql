-- DevVault Academy: run this migration in Supabase SQL Editor.
create table if not exists public.academy_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.academy_progress enable row level security;
revoke all on table public.academy_progress from anon;
grant select, insert, update on table public.academy_progress to authenticated;

drop policy if exists "Users read their own Academy progress" on public.academy_progress;
create policy "Users read their own Academy progress" on public.academy_progress
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Users create their own Academy progress" on public.academy_progress;
create policy "Users create their own Academy progress" on public.academy_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Users update their own Academy progress" on public.academy_progress;
create policy "Users update their own Academy progress" on public.academy_progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
