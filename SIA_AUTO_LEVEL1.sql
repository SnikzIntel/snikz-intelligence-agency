-- Run as project owner in Supabase SQL Editor. New signups become Level 1 Recruits.
-- Existing administrator profiles are never overwritten by this trigger.
create or replace function public.create_sia_recruit_profile()
returns trigger language plpgsql security definer
set search_path = ''
as $$
begin
  insert into public.staff_profiles(user_id,agent_name,rank,clearance,is_admin)
  values(new.id, left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), 'Agent'),60), 'Recruit', 1, false)
  on conflict (user_id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_sia_user_created on auth.users;
create trigger on_sia_user_created after insert on auth.users
for each row execute function public.create_sia_recruit_profile();
-- Backfill existing users without profiles, without changing existing ranks/admins.
insert into public.staff_profiles(user_id,agent_name,rank,clearance,is_admin)
select id,left(coalesce(nullif(trim(raw_user_meta_data ->> 'display_name'),''),'Agent'),60),'Recruit',1,false
from auth.users on conflict(user_id) do nothing;
