-- XACOBEUS LOVE · PARTE 3 · panel de moderación (verificaciones y denuncias desde el móvil)
-- Ejecuta antes las partes 1 y 2. Se puede repetir.
create table if not exists public.admins(user_id uuid primary key references auth.users(id) on delete cascade, created_at timestamptz default now());
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;
grant execute on function public.is_admin() to authenticated;
-- El primero que entra en el panel se queda como administrador (después ya nadie más puede)
create or replace function public.claim_admin() returns boolean language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  if not exists (select 1 from admins) then insert into admins(user_id) values (auth.uid()); end if;
  return exists (select 1 from admins where user_id = auth.uid());
end $$;
grant execute on function public.claim_admin() to authenticated;

-- «Verificado» solo lo pueden cambiar el panel de Supabase o las funciones internas
create or replace function public.protect_verified() returns trigger language plpgsql as $$
begin
  if new.verified is distinct from old.verified and current_user in ('authenticated','anon') then
    new.verified := old.verified;
  end if;
  return new;
end $$;

-- Verificaciones: el administrador las ve y las aprueba o rechaza
drop policy if exists "verif admin ver" on public.verifications;
create policy "verif admin ver" on public.verifications for select to authenticated using (public.is_admin());
drop policy if exists "verif admin decidir" on public.verifications;
create policy "verif admin decidir" on public.verifications for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "xl verif admin ver" on storage.objects;
create policy "xl verif admin ver" on storage.objects for select to authenticated using (bucket_id='verif' and public.is_admin());
drop policy if exists "xl verif admin borrar" on storage.objects;
create policy "xl verif admin borrar" on storage.objects for delete to authenticated using (bucket_id='verif' and public.is_admin());

-- Denuncias: el administrador las ve y las marca
drop policy if exists "rep admin ver" on public.reports;
create policy "rep admin ver" on public.reports for select to authenticated using (public.is_admin());
drop policy if exists "rep admin marcar" on public.reports;
create policy "rep admin marcar" on public.reports for update to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, update (status) on public.reports to authenticated;

-- Expulsar: borra la cuenta y todos sus datos
create or replace function public.admin_delete_user(p_user uuid) returns void language plpgsql security definer set search_path = public, auth as $$
begin
  if not public.is_admin() then raise exception 'not admin'; end if;
  if p_user = auth.uid() then raise exception 'no te puedes expulsar a ti'; end if;
  delete from auth.users where id = p_user;
end $$;
revoke all on function public.admin_delete_user(uuid) from public, anon;
grant execute on function public.admin_delete_user(uuid) to authenticated;

-- Cifras para el panel
create or replace function public.admin_stats() returns jsonb language sql stable security definer set search_path = public as $$
  select case when public.is_admin() then jsonb_build_object(
    'users', (select count(*) from profiles),
    'today', (select count(*) from profiles where last_seen > now() - interval '1 day'),
    'matches', (select count(*) from matches),
    'messages', (select count(*) from messages),
    'pending', (select count(*) from verifications where status = 'pending'),
    'reports', (select count(*) from reports where status = 'pending')) else null end;
$$;
grant execute on function public.admin_stats() to authenticated;
