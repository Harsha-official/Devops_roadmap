create table if not exists public.roadmap_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.roadmap_progress enable row level security;

drop policy if exists "Users manage own roadmap progress" on public.roadmap_progress;

create policy "Users manage own roadmap progress"
on public.roadmap_progress
for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

revoke all on public.roadmap_progress from anon;
grant select, insert, update, delete on public.roadmap_progress to authenticated;
