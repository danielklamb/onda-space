-- Onda Space — Phase 2 schema
-- profiles, notes, resonance, follows

-- ─── Profiles ────────────────────────────────────────────────
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  avatar_url text,
  bio text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
create policy "Public profiles readable" on public.profiles for select using (true);
create policy "Own profile editable" on public.profiles for update using (auth.uid() = id);
create policy "Own profile insertable" on public.profiles for insert with check (auth.uid() = id);

-- auto-create profile on first sign-in
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', null)
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ─── Notes (blog-style, world-attached) ─────────────────────
create table public.notes (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  world_slug text not null,
  title text not null default '',
  body text not null default '',
  published boolean not null default false,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_notes_world on public.notes(world_slug) where published = true;
create index idx_notes_author on public.notes(author_id);

alter table public.notes enable row level security;
create policy "Published notes readable" on public.notes for select using (published = true or auth.uid() = author_id);
create policy "Own notes insertable" on public.notes for insert with check (auth.uid() = author_id);
create policy "Own notes updatable" on public.notes for update using (auth.uid() = author_id);
create policy "Own notes deletable" on public.notes for delete using (auth.uid() = author_id);

-- ─── Resonance (hearts) ─────────────────────────────────────
create table public.resonance (
  user_id uuid not null references public.profiles(id) on delete cascade,
  target_type text not null check (target_type in ('world', 'note')),
  target_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, target_type, target_id)
);

alter table public.resonance enable row level security;
create policy "Resonance readable" on public.resonance for select using (true);
create policy "Own resonance insertable" on public.resonance for insert with check (auth.uid() = user_id);
create policy "Own resonance deletable" on public.resonance for delete using (auth.uid() = user_id);

-- aggregated counts view
create or replace view public.resonance_counts as
  select target_type, target_id, count(*) as count
  from public.resonance
  group by target_type, target_id;

-- ─── Follows ─────────────────────────────────────────────────
create table public.follows (
  user_id uuid not null references public.profiles(id) on delete cascade,
  world_slug text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, world_slug)
);

alter table public.follows enable row level security;
create policy "Own follows readable" on public.follows for select using (auth.uid() = user_id);
create policy "Own follows insertable" on public.follows for insert with check (auth.uid() = user_id);
create policy "Own follows deletable" on public.follows for delete using (auth.uid() = user_id);
