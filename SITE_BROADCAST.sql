-- Run once in the Supabase SQL Editor for this project.
create table if not exists public.sia_site_broadcasts (
    id smallint primary key default 1 check (id = 1),
    message text not null check (char_length(message) between 1 and 1000),
    published_by uuid references auth.users(id) on delete set null,
    published_at timestamptz not null default now()
);

alter table public.sia_site_broadcasts enable row level security;

revoke all on public.sia_site_broadcasts from anon, public;
grant select, insert, update, delete on public.sia_site_broadcasts to authenticated;

drop policy if exists "Authenticated users can read site broadcasts"
    on public.sia_site_broadcasts;
create policy "Authenticated users can read site broadcasts"
    on public.sia_site_broadcasts
    for select to authenticated
    using (true);

drop policy if exists "Administrators can create site broadcasts"
    on public.sia_site_broadcasts;
create policy "Administrators can create site broadcasts"
    on public.sia_site_broadcasts
    for insert to authenticated
    with check (public.sia_is_admin() is true);

drop policy if exists "Administrators can update site broadcasts"
    on public.sia_site_broadcasts;
create policy "Administrators can update site broadcasts"
    on public.sia_site_broadcasts
    for update to authenticated
    using (public.sia_is_admin() is true)
    with check (public.sia_is_admin() is true);

drop policy if exists "Administrators can end site broadcasts"
    on public.sia_site_broadcasts;
create policy "Administrators can end site broadcasts"
    on public.sia_site_broadcasts
    for delete to authenticated
    using (public.sia_is_admin() is true);

do $$
begin
    if not exists (
        select 1
        from pg_publication_tables
        where pubname = 'supabase_realtime'
          and schemaname = 'public'
          and tablename = 'sia_site_broadcasts'
    ) then
        alter publication supabase_realtime
            add table public.sia_site_broadcasts;
    end if;
end;
$$;
