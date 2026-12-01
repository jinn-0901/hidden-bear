-- Hidden Bear leaderboard schema
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null unique,
  created_at timestamptz not null default now(),
  constraint nickname_length check (char_length(nickname) between 2 and 16)
);
create table if not exists public.scores (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  score integer not null check (score between 0 and 1000000),
  level integer not null check (level between 1 and 1000),
  tries integer not null check (tries between 1 and 64),
  created_at timestamptz not null default now(),
  game_id uuid not null unique
);
alter table public.profiles enable row level security;
alter table public.scores enable row level security;
drop policy if exists "Profiles readable" on public.profiles;
create policy "Profiles readable" on public.profiles for select using (true);
drop policy if exists "Scores readable" on public.scores;
create policy "Scores readable" on public.scores for select using (true);
-- No client insert/update/delete policies: writes go through server-side functions.
create index if not exists scores_rank_idx on public.scores(score desc, level desc, created_at asc);
create index if not exists scores_user_idx on public.scores(user_id);
