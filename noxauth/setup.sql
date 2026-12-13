create table public.vault (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  data text not null,
  created_at timestamptz not null default now()
);
alter table public.vault enable row level security;
create policy "own rows" on public.vault for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter publication supabase_realtime add table public.vault;
