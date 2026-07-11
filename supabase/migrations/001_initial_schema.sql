create extension if not exists pgcrypto;

create type public.user_role as enum ('trainee', 'trainer');

create table public.users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  first_name text not null,
  last_name text not null,
  role public.user_role not null default 'trainee',
  created_at timestamptz not null default now(),
  last_login_at timestamptz not null default now(),
  constraint users_email_lowercase check (email = lower(email))
);

create table public.games (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  mastery_score integer not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.game_items (
  id uuid primary key default gen_random_uuid(),
  game_id uuid not null references public.games(id) on delete cascade,
  item_key text not null,
  title text not null,
  content text not null,
  correct_answer text not null,
  explanation text not null,
  metadata jsonb not null default '{}'::jsonb,
  difficulty text not null default 'facile',
  is_active boolean not null default true,
  unique (game_id, item_key)
);

create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  game_id uuid not null references public.games(id) on delete cascade,
  started_at timestamptz not null,
  completed_at timestamptz not null,
  score integer not null,
  max_score integer not null,
  success boolean not null,
  duration_seconds integer not null,
  constraint attempts_score_bounds check (score >= 0 and max_score > 0 and score <= max_score)
);

create table public.attempt_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.attempts(id) on delete cascade,
  game_item_id uuid not null references public.game_items(id) on delete cascade,
  position_index integer not null,
  user_answer text not null,
  correct_answer text not null,
  is_correct boolean not null,
  answer_metadata jsonb not null default '{}'::jsonb,
  answered_at timestamptz not null default now()
);

create table public.word_cloud_sessions (
  id uuid primary key default gen_random_uuid(),
  prompt text not null,
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  activated_at timestamptz
);

create table public.word_cloud_entries (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.word_cloud_sessions(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  word text not null,
  created_at timestamptz not null default now(),
  constraint word_cloud_single_word check (word = lower(word) and word !~ '\s' and length(word) between 1 and 32)
);

create index users_email_idx on public.users(email);
create index games_slug_idx on public.games(slug);
create index game_items_game_id_idx on public.game_items(game_id);
create index attempts_user_game_idx on public.attempts(user_id, game_id);
create index attempts_completed_at_idx on public.attempts(completed_at desc);
create index attempt_answers_attempt_id_idx on public.attempt_answers(attempt_id);
create index attempt_answers_item_idx on public.attempt_answers(game_item_id);
create index word_cloud_entries_session_idx on public.word_cloud_entries(session_id);

alter table public.users enable row level security;
alter table public.games enable row level security;
alter table public.game_items enable row level security;
alter table public.attempts enable row level security;
alter table public.attempt_answers enable row level security;
alter table public.word_cloud_sessions enable row level security;
alter table public.word_cloud_entries enable row level security;

create policy "prototype read users" on public.users for select using (true);
create policy "prototype write users" on public.users for insert with check (true);
create policy "prototype update users" on public.users for update using (true);
create policy "prototype read games" on public.games for select using (true);
create policy "prototype read items" on public.game_items for select using (true);
create policy "prototype read attempts" on public.attempts for select using (true);
create policy "prototype write attempts" on public.attempts for insert with check (true);
create policy "prototype read answers" on public.attempt_answers for select using (true);
create policy "prototype write answers" on public.attempt_answers for insert with check (true);
create policy "prototype read word cloud sessions" on public.word_cloud_sessions for select using (true);
create policy "prototype write word cloud sessions" on public.word_cloud_sessions for all using (true) with check (true);
create policy "prototype read word cloud entries" on public.word_cloud_entries for select using (true);
create policy "prototype write word cloud entries" on public.word_cloud_entries for insert with check (true);
create policy "prototype update word cloud entries" on public.word_cloud_entries for update using (true);
