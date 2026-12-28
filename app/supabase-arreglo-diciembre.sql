-- XACOBEUS LOVE · Arreglo: tablas, columna y permiso que la app usa y que faltaban en la base de datos.
-- No borra ni cambia datos y no mete datos de prueba. Se puede ejecutar varias veces.
begin;

-- administradores (vacía: aquí no se da permiso a nadie)
create table if not exists public.admins(user_id uuid primary key references auth.users(id) on delete cascade, created_at timestamptz default now());
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- 1) negocios: alojamientos, ocio, bici, traslados y servicios (daba 404 y hacía saltar al vigilante cada hora)
create table if not exists public.negocios(
  id uuid primary key default gen_random_uuid(),
  kind text not null constraint negocios_kind_check check (kind in ('hotel','rural','pension','hostal','camping','caravana','ocio','bici','traslado','util')),
  category text, name text not null, town text not null,
  camino text not null default 'Camino Francés', stage int, price_eur numeric, phone text, url text, description text,
  lat double precision, lng double precision, starts_at timestamptz, ends_at timestamptz,
  punto_venta boolean not null default false, test boolean not null default false,
  created_at timestamptz not null default now());
create index if not exists negocios_camino on public.negocios(camino, stage);
alter table public.negocios enable row level security;
revoke all on public.negocios from anon, authenticated;
grant select on public.negocios to anon, authenticated;
grant insert, update, delete on public.negocios to authenticated;
drop policy if exists "negocios leer" on public.negocios;
create policy "negocios leer" on public.negocios for select to anon, authenticated using (true);
drop policy if exists "negocios admin alta" on public.negocios;
create policy "negocios admin alta" on public.negocios for insert to authenticated with check (public.is_admin());
drop policy if exists "negocios admin cambiar" on public.negocios;
create policy "negocios admin cambiar" on public.negocios for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "negocios admin borrar" on public.negocios;
create policy "negocios admin borrar" on public.negocios for delete to authenticated using (public.is_admin());

-- 2) credencial: los sellos de cada peregrino (daba 404 y solo se guardaban en su móvil)
create table if not exists public.sellos(
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  ref text not null check (char_length(ref) <= 80), name text check (char_length(name) <= 120),
  town text check (char_length(town) <= 80), kind text check (char_length(kind) <= 20),
  at timestamptz not null default now(), primary key(user_id, ref));
alter table public.sellos enable row level security;
revoke all on public.sellos from anon, authenticated;
grant select, insert, delete on public.sellos to authenticated;
drop policy if exists "sellos propios" on public.sellos;
create policy "sellos propios" on public.sellos for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- 3) modo invisible: sin esta columna tampoco se guardaban en la nube el modo familia ni los modos elegidos
alter table public.profiles add column if not exists invisible boolean not null default false;
grant select (invisible), update (invisible) on public.profiles to authenticated;
create or replace function public.can_see_hidden(p uuid) returns boolean language sql stable security definer set search_path = public as $$
  select p = auth.uid()
    or exists (select 1 from matches m where (m.user_a = auth.uid() and m.user_b = p) or (m.user_b = auth.uid() and m.user_a = p))
    or exists (select 1 from meetups q join meetup_members b on b.meetup_id = q.id where q.creator_id = auth.uid() and b.user_id = p)
    or exists (select 1 from meetups q join meetup_members a on a.meetup_id = q.id where q.creator_id = p and a.user_id = auth.uid())
    or exists (select 1 from admins where user_id = auth.uid());
$$;
revoke all on function public.can_see_hidden(uuid) from public, anon;
grant execute on function public.can_see_hidden(uuid) to authenticated;
drop policy if exists profiles_invisible on public.profiles;
create policy profiles_invisible on public.profiles as restrictive for select to authenticated
  using (not invisible or public.can_see_hidden(id));

-- 4) avisos de «me gusta»: había norma de acceso (cada uno ve solo los suyos) pero faltaba el permiso de lectura (403)
grant select on public.like_alerts to authenticated;

-- 5) registro de errores de la app (como mucho 30 por minuto; solo los lee un administrador)
create table if not exists public.app_errors(
  id uuid primary key default gen_random_uuid(), user_id uuid default auth.uid(),
  msg text not null check (char_length(msg) <= 500), src text check (char_length(src) <= 300), line int,
  stack text check (char_length(stack) <= 2000), ua text check (char_length(ua) <= 300), lang text check (char_length(lang) <= 10),
  tab text check (char_length(tab) <= 20), ver text check (char_length(ver) <= 20), url text check (char_length(url) <= 200),
  at timestamptz, created_at timestamptz not null default now());
create index if not exists app_errors_created on public.app_errors(created_at desc);
alter table public.app_errors enable row level security;
revoke all on public.app_errors from anon, authenticated;
grant insert on public.app_errors to anon, authenticated;
grant select, delete on public.app_errors to authenticated;
create or replace function public.errors_last_minute() returns bigint language sql stable security definer set search_path = public as $$
  select count(*) from app_errors where created_at > now() - interval '1 minute';
$$;
revoke all on function public.errors_last_minute() from public;
grant execute on function public.errors_last_minute() to anon, authenticated;
drop policy if exists "errores enviar" on public.app_errors;
create policy "errores enviar" on public.app_errors for insert to anon, authenticated
  with check ((user_id is null or user_id = (select auth.uid())) and public.errors_last_minute() < 30);
drop policy if exists "errores admin ver" on public.app_errors;
create policy "errores admin ver" on public.app_errors for select to authenticated using (public.is_admin());
drop policy if exists "errores admin borrar" on public.app_errors;
create policy "errores admin borrar" on public.app_errors for delete to authenticated using (public.is_admin());

-- 6) entrada al panel de administración (admin.html), desde donde se dan de alta los negocios.
--    Solo entra quien tenga el código. Para verlo, en Supabase → SQL Editor: select code from public.admin_code;
create table if not exists public.admin_code(code text primary key, created_at timestamptz default now());
alter table public.admin_code enable row level security;
revoke all on public.admin_code from anon, authenticated;
insert into public.admin_code(code) select upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12)) where not exists (select 1 from public.admin_code);
create or replace function public.claim_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;
revoke all on function public.claim_admin() from public, anon;
grant execute on function public.claim_admin() to authenticated;
create or replace function public.claim_admin_code(p_code text) returns boolean language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  if exists (select 1 from admin_code where code = upper(trim(p_code))) then
    insert into admins(user_id) values (auth.uid()) on conflict do nothing;
  else
    perform pg_sleep(1); -- frena a quien intente adivinar el código
  end if;
  return exists (select 1 from admins where user_id = auth.uid());
end $$;
revoke all on function public.claim_admin_code(text) from public, anon;
grant execute on function public.claim_admin_code(text) to authenticated;
create or replace function public.admin_stats() returns jsonb language sql stable security definer set search_path = public as $$
  select case when public.is_admin() then jsonb_build_object(
    'users', (select count(*) from profiles),
    'today', (select count(*) from profiles where last_seen > now() - interval '1 day'),
    'matches', (select count(*) from matches),
    'messages', (select count(*) from messages),
    'pending', (select count(*) from verifications where status = 'pending'),
    'reports', (select count(*) from reports where status = 'pending')) else null end;
$$;
revoke all on function public.admin_stats() from public, anon;
grant execute on function public.admin_stats() to authenticated;

commit;
notify pgrst, 'reload schema';
