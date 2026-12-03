begin;

alter table public.ratings
  add column if not exists route_rating text,
  add column if not exists route_stop text,
  add column if not exists route_issue text;

-- Ratings stay owner-only. Return one boolean to a participant for an ended date.
create or replace function public.after_date_mutual_yes(p_plan_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.plans p
    where p.id = p_plan_id and p.status = 'ended'
      and (p.user_a = auth.uid() or p.user_b = auth.uid()::text)
      and exists (select 1 from public.ratings r
                  where r.plan_id = p.id and r.user_id = p.user_a and r.again = 'Yes!')
      and exists (select 1 from public.ratings r
                  where r.plan_id = p.id and r.user_id::text = p.user_b and r.again = 'Yes!')
  );
$$;

revoke all on function public.after_date_mutual_yes(uuid) from public;
grant execute on function public.after_date_mutual_yes(uuid) to authenticated;

create table if not exists public.removed_date_chats (
  plan_id uuid not null references public.plans on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  primary key (plan_id, user_id)
);
alter table public.removed_date_chats enable row level security;
grant select, insert on public.removed_date_chats to authenticated;
drop policy if exists "read own date removals" on public.removed_date_chats;
create policy "read own date removals" on public.removed_date_chats for select to authenticated
  using (user_id = auth.uid());
drop policy if exists "remove own completed date" on public.removed_date_chats;
create policy "remove own completed date" on public.removed_date_chats for insert to authenticated
  with check (user_id = auth.uid() and exists (
    select 1 from public.plans p where p.id = plan_id and p.status = 'ended'
      and (p.user_a = auth.uid() or p.user_b = auth.uid()::text)
  ));

create or replace function public.date_chat_closed(p_plan_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.plans p
    join public.removed_date_chats r on r.plan_id = p.id
    where p.id = p_plan_id and (p.user_a = auth.uid() or p.user_b = auth.uid()::text)
  );
$$;
revoke all on function public.date_chat_closed(uuid) from public;
grant execute on function public.date_chat_closed(uuid) to authenticated;

drop policy if exists "closed dates reject messages" on public.messages;
create policy "closed dates reject messages" on public.messages as restrictive
  for insert to authenticated with check (not public.date_chat_closed(plan_id));

commit;
