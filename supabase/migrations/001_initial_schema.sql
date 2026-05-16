-- Forest Noir — initial schema
-- Run in Supabase SQL Editor or via CLI

create extension if not exists "uuid-ossp";

create type story_status as enum ('pending', 'approved', 'rejected');
create type user_role as enum ('user', 'admin', 'moderator');
create type notification_type as enum (
  'like', 'comment', 'badge', 'growth_reminder', 'community', 'story_approved'
);

-- Profiles (extends auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  avatar_url text,
  bio text,
  location text,
  role user_role not null default 'user',
  xp integer not null default 0,
  streak integer not null default 0,
  created_at timestamptz not null default now()
);

-- Stories
create table public.stories (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null,
  image_url text not null,
  tree_type text not null,
  latitude double precision,
  longitude double precision,
  location_label text,
  likes_count integer not null default 0,
  comments_count integer not null default 0,
  status story_status not null default 'pending',
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create index stories_user_id_idx on public.stories(user_id);
create index stories_status_idx on public.stories(status);
create index stories_created_at_idx on public.stories(created_at desc);
create index stories_location_idx on public.stories(latitude, longitude);

-- Tree growth updates
create table public.tree_updates (
  id uuid primary key default uuid_generate_v4(),
  story_id uuid not null references public.stories(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  image_url text,
  growth_note text not null,
  created_at timestamptz not null default now()
);

-- Comments
create table public.comments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  story_id uuid not null references public.stories(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);

-- Likes
create table public.likes (
  user_id uuid not null references public.profiles(id) on delete cascade,
  story_id uuid not null references public.stories(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, story_id)
);

-- Badges
create table public.badges (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  icon text not null,
  description text,
  xp_required integer not null default 0
);

create table public.user_badges (
  user_id uuid not null references public.profiles(id) on delete cascade,
  badge_id uuid not null references public.badges(id) on delete cascade,
  earned_at timestamptz not null default now(),
  primary key (user_id, badge_id)
);

-- Notifications
create table public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type notification_type not null,
  title text not null,
  body text,
  link text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Reports (moderation)
create table public.reports (
  id uuid primary key default uuid_generate_v4(),
  reporter_id uuid references public.profiles(id) on delete set null,
  story_id uuid references public.stories(id) on delete cascade,
  reason text not null,
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  base_username text;
  final_username text;
  suffix int := 0;
begin
  base_username := coalesce(
    nullif(split_part(new.email, '@', 1), ''),
    'planter'
  );
  final_username := base_username;

  while exists (select 1 from public.profiles where username = final_username) loop
    suffix := suffix + 1;
    final_username := base_username || suffix::text;
  end loop;

  insert into public.profiles (id, username, avatar_url)
  values (
    new.id,
    final_username,
    coalesce(new.raw_user_meta_data->>'avatar_url', null)
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Like count sync
create or replace function public.sync_story_likes_count()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    update public.stories set likes_count = likes_count + 1 where id = new.story_id;
  elsif tg_op = 'DELETE' then
    update public.stories set likes_count = greatest(likes_count - 1, 0) where id = old.story_id;
  end if;
  return coalesce(new, old);
end;
$$;

create trigger likes_count_insert after insert on public.likes
  for each row execute procedure public.sync_story_likes_count();
create trigger likes_count_delete after delete on public.likes
  for each row execute procedure public.sync_story_likes_count();

-- Comment count sync
create or replace function public.sync_story_comments_count()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    update public.stories set comments_count = comments_count + 1 where id = new.story_id;
  elsif tg_op = 'DELETE' then
    update public.stories set comments_count = greatest(comments_count - 1, 0) where id = old.story_id;
  end if;
  return coalesce(new, old);
end;
$$;

create trigger comments_count_insert after insert on public.comments
  for each row execute procedure public.sync_story_comments_count();
create trigger comments_count_delete after delete on public.comments
  for each row execute procedure public.sync_story_comments_count();

-- Seed badges
insert into public.badges (title, icon, description, xp_required) values
  ('First Plantation', '🌱', 'Plant your first tree', 100),
  ('Forest Builder', '🌳', 'Share 10 verified stories', 500),
  ('Earth Guardian', '🛡', 'Lead a community drive', 1000),
  ('30 Day Contributor', '🔥', '30-day activity streak', 750);

-- RLS
alter table public.profiles enable row level security;
alter table public.stories enable row level security;
alter table public.tree_updates enable row level security;
alter table public.comments enable row level security;
alter table public.likes enable row level security;
alter table public.badges enable row level security;
alter table public.user_badges enable row level security;
alter table public.notifications enable row level security;
alter table public.reports enable row level security;

-- Profiles policies
create policy "Profiles are viewable by everyone"
  on public.profiles for select using (true);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Stories policies
create policy "Approved stories are public"
  on public.stories for select using (
    status = 'approved' or auth.uid() = user_id
    or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'moderator'))
  );
create policy "Users can insert own stories"
  on public.stories for insert with check (auth.uid() = user_id);
create policy "Users can update own pending stories"
  on public.stories for update using (
    auth.uid() = user_id or exists (
      select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'moderator')
    )
  );
create policy "Admins can delete stories"
  on public.stories for delete using (
    auth.uid() = user_id or exists (
      select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'moderator')
    )
  );

-- Comments
create policy "Comments on visible stories"
  on public.comments for select using (true);
create policy "Authenticated users comment"
  on public.comments for insert with check (auth.uid() = user_id);
create policy "Users delete own comments"
  on public.comments for delete using (auth.uid() = user_id);

-- Likes
create policy "Likes visible to all"
  on public.likes for select using (true);
create policy "Users manage own likes"
  on public.likes for all using (auth.uid() = user_id);

-- Tree updates
create policy "Tree updates visible"
  on public.tree_updates for select using (true);
create policy "Users add updates to own stories"
  on public.tree_updates for insert with check (auth.uid() = user_id);

-- Badges
create policy "Badges public" on public.badges for select using (true);
create policy "User badges public" on public.user_badges for select using (true);

-- Notifications
create policy "Users see own notifications"
  on public.notifications for select using (auth.uid() = user_id);
create policy "Users update own notifications"
  on public.notifications for update using (auth.uid() = user_id);

-- Reports
create policy "Users create reports"
  on public.reports for insert with check (auth.uid() = reporter_id);
create policy "Admins view reports"
  on public.reports for select using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'moderator'))
  );

-- Realtime (optional — enable in Supabase dashboard for notifications)
-- alter publication supabase_realtime add table public.notifications;
