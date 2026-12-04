-- Date Quest — run this once in Supabase → SQL Editor → New query → Run.
-- Three tables. Venues, routes and pre-made profiles live in data/catalog.js, not here.

create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text,
  avatar_url text,
  bio text,
  interests text[] default '{}',
  days text[] default '{}',
  start_hour int,
  end_hour int,
  area jsonb,             -- the range drawn on the map: [[x,y], ...]
  pay_style text,         -- 'treat' | 'split' | 'either' (private, only used for matching)
  home_x int, home_y int, home_label text,
  created_at timestamptz default now()
);

create table if not exists public.plans (
  id uuid primary key default gen_random_uuid(),
  user_a uuid not null references auth.users on delete cascade,
  user_b text not null,   -- another user's id, or 'seed:maya' for a pre-made profile
  core_id text not null,
  day text, start numeric,
  percent int,
  addons_a text[] default '{}',
  addons_b text[] default '{}',
  status text default 'proposed',  -- proposed → booked
  payer text,                       -- user id of whoever treats, or 'split'
  created_at timestamptz default now()
);

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  plan_id uuid not null references public.plans on delete cascade,
  sender text not null,
  kind text default 'text',  -- 'text' | 'treat' | 'split' | 'system'
  body text,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.plans enable row level security;
alter table public.messages enable row level security;

-- Profiles: any signed-in user can read (needed for matching); you can only write your own.
drop policy if exists "profiles read" on public.profiles;
create policy "profiles read" on public.profiles for select to authenticated using (true);
drop policy if exists "profiles write" on public.profiles;
create policy "profiles write" on public.profiles for all to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Plans: only the two people in a plan can see or change it.
drop policy if exists "plans members" on public.plans;
create policy "plans members" on public.plans for all to authenticated
  using (auth.uid() = user_a or auth.uid()::text = user_b)
  with check (auth.uid() = user_a or auth.uid()::text = user_b);

drop policy if exists "messages members" on public.messages;
create policy "messages members" on public.messages for all to authenticated
  using (exists (select 1 from public.plans p where p.id = plan_id and (auth.uid() = p.user_a or auth.uid()::text = p.user_b)))
  with check (exists (select 1 from public.plans p where p.id = plan_id and (auth.uid() = p.user_a or auth.uid()::text = p.user_b)));

-- Realtime: push plan and message changes to both phones.
do $$ begin
  alter publication supabase_realtime add table public.plans;
exception when duplicate_object then null; end $$;
do $$ begin
  alter publication supabase_realtime add table public.messages;
exception when duplicate_object then null; end $$;

-- Let signed-in users reach these tables through the API (row-level security above still decides which rows).
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles, public.plans, public.messages to authenticated;

-- ===== Quests (added later; safe to run again) =====
alter table public.plans add column if not exists started_at timestamptz;
alter table public.plans add column if not exists ended_at timestamptz;

-- Private date ratings: only the person who wrote one can read it.
create table if not exists public.ratings (
  plan_id uuid not null references public.plans on delete cascade,
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  met text, safe text, again text, best text,
  created_at timestamptz default now(),
  primary key (plan_id, user_id)
);
alter table public.ratings enable row level security;
drop policy if exists "ratings own" on public.ratings;
create policy "ratings own" on public.ratings for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update, delete on public.ratings to authenticated;

-- ===== Sidequests (paid add-on with a quest pack) =====
alter table public.plans add column if not exists sidequest text;        -- ADDONS id
alter table public.plans add column if not exists sidequest_by text;     -- who proposed it
alter table public.plans add column if not exists sidequest_ok boolean default false;   -- the other person agreed
alter table public.plans add column if not exists sidequest_paid boolean default false; -- tickets bought (test mode)

-- ===== Regions (brooklyn | midtown holiday map) =====
alter table public.profiles add column if not exists region text default 'brooklyn';

-- ===== Couple / friend mode: link two accounts =====
alter table public.profiles add column if not exists partner_id text;  -- linked person's id, or 'none' after unlinking

-- ===== Launch: waitlist, pilot invite codes, matching switch (run once) =====
-- Everyone who finishes onboarding lands on the waitlist (with their Google email) until matching opens.
create table if not exists public.waitlist (
  user_id uuid primary key references auth.users on delete cascade default auth.uid(),
  email text, name text, region text, source text,
  created_at timestamptz default now(),
  notified_at timestamptz
);
alter table public.waitlist enable row level security;
drop policy if exists "waitlist own" on public.waitlist;
create policy "waitlist own" on public.waitlist for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update on public.waitlist to authenticated;

-- Pilot testers get in before matching opens. Only the functions below can grant this.
create table if not exists public.pilot_access (
  user_id uuid primary key references auth.users on delete cascade,
  code text, created_at timestamptz default now()
);
alter table public.pilot_access enable row level security;
drop policy if exists "pilot read own" on public.pilot_access;
create policy "pilot read own" on public.pilot_access for select to authenticated using (user_id = auth.uid());
grant select on public.pilot_access to authenticated;

-- Invite codes: no policies, so nobody can read or change them through the API.
create table if not exists public.invite_codes (
  code text primary key, max_uses int default 2, uses int default 0, active boolean default true, note text
);
alter table public.invite_codes enable row level security;

-- Global switches the team flips in the Table Editor.
create table if not exists public.app_settings (key text primary key, value jsonb);
alter table public.app_settings enable row level security;
drop policy if exists "settings read" on public.app_settings;
create policy "settings read" on public.app_settings for select using (true);
grant select on public.app_settings to anon, authenticated;
insert into public.app_settings (key, value) values ('matching_open', 'false') on conflict (key) do nothing;

create or replace function public.redeem_invite(p_code text) returns boolean
language plpgsql security definer set search_path = public as $$
declare hit text;
begin
  if auth.uid() is null then return false; end if;
  if exists (select 1 from pilot_access where user_id = auth.uid()) then return true; end if;
  update invite_codes set uses = uses + 1
    where upper(code) = upper(trim(p_code)) and active and uses < max_uses
    returning code into hit;
  if hit is null then return false; end if;
  insert into pilot_access (user_id, code) values (auth.uid(), hit) on conflict do nothing;
  return true;
end $$;

-- Someone who opens a pilot tester's invite link joins the pilot too.
create or replace function public.join_partner_pilot(p_partner uuid) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  if exists (select 1 from pilot_access where user_id = p_partner) then
    insert into pilot_access (user_id, code) values (auth.uid(), 'partner') on conflict do nothing;
    return true;
  end if;
  return false;
end $$;

revoke all on function public.redeem_invite(text) from public;
revoke all on function public.join_partner_pilot(uuid) from public;
grant execute on function public.redeem_invite(text) to authenticated;
grant execute on function public.join_partner_pilot(uuid) to authenticated;

-- ===== Gender + who you want to meet (run once; safe to run again) =====
alter table public.profiles add column if not exists gender text;                 -- 'woman' | 'man' | 'nonbinary'
alter table public.profiles add column if not exists seeking text[] default '{}'; -- genders this person wants to match with

-- ===== Profile page: age (run once; safe to run again). bio and home_label already exist. =====
alter table public.profiles add column if not exists age int check (age is null or age between 18 and 99);
