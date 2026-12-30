-- Run once in the Supabase SQL Editor for this project.
-- Authenticated SIA agents can use one shared worldwide chat room.

create table if not exists public.sia_agent_chat_messages (
    id uuid primary key default gen_random_uuid(),
    sender_id uuid not null references auth.users(id) on delete cascade,
    sender_name text not null,
    body text not null check (char_length(btrim(body)) between 1 and 2000),
    created_at timestamptz not null default now(),
    expires_at timestamptz generated always as (created_at + interval '24 hours') stored
);

create index if not exists sia_agent_chat_messages_created_at_idx
    on public.sia_agent_chat_messages (created_at desc);

create or replace function public.sia_chat_set_sender_name()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    select p.agent_name
      into new.sender_name
      from public.staff_profiles as p
     where p.user_id = new.sender_id;

    if new.sender_name is null or btrim(new.sender_name) = '' then
        raise exception 'An SIA staff profile is required to send chat messages';
    end if;

    return new;
end;
$$;

drop trigger if exists sia_agent_chat_set_sender_name
    on public.sia_agent_chat_messages;
create trigger sia_agent_chat_set_sender_name
    before insert on public.sia_agent_chat_messages
    for each row execute function public.sia_chat_set_sender_name();

alter table public.sia_agent_chat_messages enable row level security;
revoke all on public.sia_agent_chat_messages from anon, public;
grant select, insert on public.sia_agent_chat_messages to authenticated;

drop policy if exists "Authenticated agents can read active chat messages"
    on public.sia_agent_chat_messages;
create policy "Authenticated agents can read active chat messages"
    on public.sia_agent_chat_messages
    for select to authenticated
    using (expires_at > now());

drop policy if exists "Agents can send their own chat messages"
    on public.sia_agent_chat_messages;
create policy "Agents can send their own chat messages"
    on public.sia_agent_chat_messages
    for insert to authenticated
    with check (sender_id = (select auth.uid()));

-- Hide expired messages immediately through RLS; physically remove them every minute.
create extension if not exists pg_cron with schema pg_catalog;
select cron.schedule(
    'sia-agent-chat-expiration',
    '* * * * *',
    'delete from public.sia_agent_chat_messages where expires_at <= now()'
)
where not exists (
    select 1 from cron.job where jobname = 'sia-agent-chat-expiration'
);

do $$
begin
    if not exists (
        select 1
          from pg_publication_tables
         where pubname = 'supabase_realtime'
           and schemaname = 'public'
           and tablename = 'sia_agent_chat_messages'
    ) then
        alter publication supabase_realtime
            add table public.sia_agent_chat_messages;
    end if;
end;
$$;
