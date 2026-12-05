-- Run this SQL in your Supabase Dashboard -> SQL Editor

-- 1. Kiss Counter & Aggregate Stats
create table if not exists public.couple_stats (
  id text primary key,
  total_kisses bigint not null default 0,
  you_visits bigint not null default 0,
  you_time bigint not null default 0,
  her_visits bigint not null default 0,
  her_time bigint not null default 0,
  updated_at timestamptz not null default now()
);

insert into public.couple_stats (id)
values ('main')
on conflict (id) do nothing;

-- 2. Individual Visit Sessions
create table if not exists public.couple_visits (
  id uuid primary key default gen_random_uuid(),
  role text not null check (role in ('you', 'her')),
  duration_seconds integer not null default 0,
  started_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);

-- 3. Shared Memories (photos, dates, captions, locations)
create table if not exists public.couple_memories (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text not null,
  memory_date text not null,
  location text not null,
  image_url text not null,
  category text not null default 'beautiful-moments',
  created_by text not null default 'you',
  created_at timestamptz not null default now()
);

-- 4. Private Chat Messages
create table if not exists public.couple_messages (
  id uuid primary key default gen_random_uuid(),
  sender text not null check (sender in ('you', 'her')),
  content text not null,
  type text not null default 'text' check (type in ('text', 'photo')),
  created_at bigint not null
);

-- Atomic RPC helpers for kiss counter and visit stats
create or replace function public.increment_kiss_count()
returns bigint
language plpgsql
security definer
as $$
declare
  next_total bigint;
begin
  update public.couple_stats
  set total_kisses = total_kisses + 1,
      updated_at = now()
  where id = 'main'
  returning total_kisses into next_total;
  return coalesce(next_total, 0);
end;
$$;

create or replace function public.increment_visit_start(p_role text)
returns void
language plpgsql
security definer
as $$
begin
  if p_role = 'you' then
    update public.couple_stats
    set you_visits = you_visits + 1, updated_at = now()
    where id = 'main';
  elsif p_role = 'her' then
    update public.couple_stats
    set her_visits = her_visits + 1, updated_at = now()
    where id = 'main';
  end if;
end;
$$;

create or replace function public.increment_visit_time(p_role text, p_delta integer)
returns void
language plpgsql
security definer
as $$
begin
  if p_delta <= 0 then
    return;
  end if;
  if p_role = 'you' then
    update public.couple_stats
    set you_time = you_time + p_delta, updated_at = now()
    where id = 'main';
  elsif p_role = 'her' then
    update public.couple_stats
    set her_time = her_time + p_delta, updated_at = now()
    where id = 'main';
  end if;
end;
$$;

-- Row Level Security (enable open read/write for the private couple app;
-- add Supabase Auth policies if you later restrict access with user logins)
alter table public.couple_stats enable row level security;
alter table public.couple_visits enable row level security;
alter table public.couple_memories enable row level security;
alter table public.couple_messages enable row level security;

drop policy if exists "couple_stats_all" on public.couple_stats;
create policy "couple_stats_all" on public.couple_stats for all using (true) with check (true);

drop policy if exists "couple_visits_all" on public.couple_visits;
create policy "couple_visits_all" on public.couple_visits for all using (true) with check (true);

drop policy if exists "couple_memories_all" on public.couple_memories;
create policy "couple_memories_all" on public.couple_memories for all using (true) with check (true);

drop policy if exists "couple_messages_all" on public.couple_messages;
create policy "couple_messages_all" on public.couple_messages for all using (true) with check (true);

-- Enable Realtime on tables
alter publication supabase_realtime add table public.couple_stats;
alter publication supabase_realtime add table public.couple_memories;
alter publication supabase_realtime add table public.couple_messages;

-- Optional: Create public storage bucket "memories" for uploaded photos
insert into storage.buckets (id, name, public)
values ('memories', 'memories', true)
on conflict (id) do nothing;

drop policy if exists "memories_bucket_read" on storage.objects;
create policy "memories_bucket_read" on storage.objects
for select using (bucket_id = 'memories');

drop policy if exists "memories_bucket_insert" on storage.objects;
create policy "memories_bucket_insert" on storage.objects
for insert with check (bucket_id = 'memories');
