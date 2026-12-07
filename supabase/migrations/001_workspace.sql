create table if not exists public.profiles (
 user_id uuid primary key references auth.users on delete cascade,
 data jsonb not null
);
create table if not exists public.learning_records (
 user_id uuid references auth.users on delete cascade,
 kind text not null check (kind in ('attempt','speaking','bookmark','gd','assessment')),
 record_id text not null,
 data jsonb not null,
 created_at timestamptz not null default now(),
 primary key (user_id,kind,record_id)
);
alter table public.profiles enable row level security;
alter table public.learning_records enable row level security;
drop policy if exists own_profile on public.profiles;
create policy own_profile on public.profiles for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
drop policy if exists own_learning on public.learning_records;
create policy own_learning on public.learning_records for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
grant select, insert, update, delete on public.profiles, public.learning_records to authenticated;
