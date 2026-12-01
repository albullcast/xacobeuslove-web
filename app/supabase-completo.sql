-- XACOBEUS LOVE · TODO EN UNO DE VERDAD (partes 1, 2 y 3 + novedades + traslados y servicios + tienda + blindaje de seguridad).
-- Supabase › SQL Editor › pega todo › Run. Se puede ejecutar todas las veces que quieras.
-- Al terminar verás tu CÓDIGO DE ADMINISTRADOR: guárdalo, lo pide el panel de administración la primera vez.

-- XACOBEUS LOVE · PARTE 1 de 2 (SQL 3 + 4). Supabase > SQL Editor > Run. Se puede repetir.
-- XACOBEUS LOVE — Actualización 3 (sexo y preferencia para citas)
-- Pégalo en Supabase → SQL Editor → nuevo fragmento → Run. Se puede repetir sin problema.

alter table public.profiles add column if not exists gender text
  check (gender in ('f','m','x'));
alter table public.profiles add column if not exists seek text default 'a'
  check (seek in ('f','m','a'));

-- Los demás pueden ver el sexo y a quién busca (para filtrar las citas)
grant select (gender, seek) on public.profiles to authenticated;

-- XACOBEUS LOVE — Actualización 4 (mapa, mascotas, regalos, visitas y borrar mensajes)
-- Pégalo en Supabase → SQL Editor → nuevo fragmento → Run. Se puede repetir sin problema.

-- 1) Check-in en los pueblos (cada uno da una mascota)
create table if not exists public.checkins (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  camino     text not null,
  town       text not null,
  mascot     smallint not null check (mascot between 0 and 9),
  created_at timestamptz default now(),
  unique (user_id, camino, town)
);
alter table public.checkins enable row level security;
drop policy if exists p_chk_read on public.checkins;
create policy p_chk_read on public.checkins for select to authenticated using (user_id = auth.uid());
drop policy if exists p_chk_ins on public.checkins;
create policy p_chk_ins on public.checkins for insert to authenticated with check (user_id = auth.uid());
grant select, insert on public.checkins to authenticated;

-- 2) Regalos: dejar una mascota a otro peregrino en un punto del Camino
create table if not exists public.gifts (
  id         uuid primary key default gen_random_uuid(),
  from_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  to_id      uuid not null references auth.users(id) on delete cascade,
  mascot     smallint not null check (mascot between 0 and 9),
  camino     text not null,
  town       text not null,
  picked     boolean not null default false,
  picked_at  timestamptz,
  created_at timestamptz default now(),
  check (from_id <> to_id)
);
create index if not exists idx_gifts_to on public.gifts(to_id);
alter table public.gifts enable row level security;
drop policy if exists p_gift_read on public.gifts;
create policy p_gift_read on public.gifts for select to authenticated
  using (from_id = auth.uid() or to_id = auth.uid());
drop policy if exists p_gift_send on public.gifts;
create policy p_gift_send on public.gifts for insert to authenticated
  with check (from_id = auth.uid() and not public.is_blocked(auth.uid(), to_id));
drop policy if exists p_gift_pick on public.gifts;
create policy p_gift_pick on public.gifts for update to authenticated
  using (to_id = auth.uid()) with check (to_id = auth.uid());
revoke all on public.gifts from authenticated;
grant select, insert on public.gifts to authenticated;
grant update (picked, picked_at) on public.gifts to authenticated;

-- Máximo 20 regalos al día por persona (contra el spam)
create or replace function public.gift_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from gifts where from_id = new.from_id
      and created_at > now() - interval '1 day') >= 20 then
    raise exception 'gift limit';
  end if;
  return new;
end $$;
drop trigger if exists trg_gift_limit on public.gifts;
create trigger trg_gift_limit before insert on public.gifts
  for each row execute function public.gift_limit();

-- 3) Visitas a tu perfil de citas (solo las ves tú)
create table if not exists public.visits (
  viewer_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  viewed_id uuid not null references auth.users(id) on delete cascade,
  day       date not null default current_date,
  at        timestamptz not null default now(),
  primary key (viewer_id, viewed_id, day),
  check (viewer_id <> viewed_id)
);
create index if not exists idx_visits_viewed on public.visits(viewed_id, at desc);
alter table public.visits enable row level security;
drop policy if exists p_vis_ins on public.visits;
create policy p_vis_ins on public.visits for insert to authenticated
  with check (viewer_id = auth.uid() and not public.is_blocked(auth.uid(), viewed_id));
drop policy if exists p_vis_read on public.visits;
create policy p_vis_read on public.visits for select to authenticated
  using (viewed_id = auth.uid() and not public.is_blocked(auth.uid(), viewer_id));
grant select, insert on public.visits to authenticated;

-- 4) Borrar un mensaje enviado (se queda como «Mensaje eliminado» para los dos)
alter table public.messages add column if not exists deleted boolean not null default false;
drop policy if exists p_msg_del on public.messages;
create policy p_msg_del on public.messages for update to authenticated
  using (sender_id = auth.uid()) with check (sender_id = auth.uid());
revoke update on public.messages from authenticated;
grant update (deleted, body) on public.messages to authenticated;

-- 5) Avisos en tiempo real
do $$ begin alter publication supabase_realtime add table public.gifts; exception when others then null; end $$;


-- XACOBEUS LOVE · PARTE 2 de 2 (SQL 5 + 6). Ejecuta antes la parte 1. Se puede repetir.
-- XACOBEUS LOVE · v5.0 · fotos de perfil y diario del Camino
-- Pégalo entero en Supabase > SQL Editor > New query > Run. Se puede ejecutar varias veces.
alter table public.profiles add column if not exists photos text[] not null default '{}';
grant select (photos), update (photos) on public.profiles to authenticated;
alter table public.profiles drop constraint if exists photos_max6;
alter table public.profiles add constraint photos_max6 check (coalesce(array_length(photos,1),0)<=6);

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('fotos','fotos',true,3145728,array['image/jpeg','image/png','image/webp']),
       ('diario','diario',false,3145728,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

drop policy if exists "xl fotos ver" on storage.objects;
drop policy if exists "xl fotos subir" on storage.objects;
drop policy if exists "xl fotos borrar" on storage.objects;
drop policy if exists "xl diario ver" on storage.objects;
drop policy if exists "xl diario subir" on storage.objects;
drop policy if exists "xl diario borrar" on storage.objects;
create policy "xl fotos ver" on storage.objects for select to authenticated using (bucket_id='fotos');
create policy "xl fotos subir" on storage.objects for insert to authenticated with check (bucket_id='fotos' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "xl fotos borrar" on storage.objects for delete to authenticated using (bucket_id='fotos' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "xl diario ver" on storage.objects for select to authenticated using (bucket_id='diario' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "xl diario subir" on storage.objects for insert to authenticated with check (bucket_id='diario' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "xl diario borrar" on storage.objects for delete to authenticated using (bucket_id='diario' and (storage.foldername(name))[1]=auth.uid()::text);

create table if not exists public.diario(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  camino text not null,
  stage int not null,
  note text not null default '' check (char_length(note)<=1000),
  photos text[] not null default '{}' check (coalesce(array_length(photos,1),0)<=4),
  created_at timestamptz not null default now());
create index if not exists diario_user on public.diario(user_id,created_at);
alter table public.diario enable row level security;
drop policy if exists "diario propio" on public.diario;
create policy "diario propio" on public.diario for all to authenticated using (user_id=auth.uid()) with check (user_id=auth.uid());
grant select,insert,update,delete on public.diario to authenticated;

-- XACOBEUS LOVE · v6.0 · leído, «les gustas», verificación, chat de grupo, fotos en el chat y notificaciones
-- Necesita haber ejecutado antes SQL 3, 4 y 5 (o usa supabase-todo.sql, que lo lleva todo). Se puede ejecutar varias veces.

-- 1) Perfil verificado: solo el equipo puede marcarlo (desde el panel de Supabase)
alter table public.profiles add column if not exists verified boolean not null default false;
grant select (verified) on public.profiles to authenticated;
create or replace function public.protect_verified() returns trigger language plpgsql as $$
begin
  if new.verified is distinct from old.verified and current_user in ('authenticated','anon') then
    new.verified := old.verified;
  end if;
  return new;
end $$;
drop trigger if exists protect_verified on public.profiles;
create trigger protect_verified before update on public.profiles for each row execute function public.protect_verified();

create table if not exists public.verifications(
  user_id uuid primary key references auth.users(id) on delete cascade default auth.uid(),
  pose text not null,
  path text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now());
alter table public.verifications enable row level security;
drop policy if exists "verif propia" on public.verifications;
create policy "verif propia" on public.verifications for select to authenticated using (user_id = auth.uid());
drop policy if exists "verif enviar" on public.verifications;
create policy "verif enviar" on public.verifications for insert to authenticated with check (user_id = auth.uid() and status = 'pending');
drop policy if exists "verif repetir" on public.verifications;
create policy "verif repetir" on public.verifications for update to authenticated using (user_id = auth.uid() and status <> 'approved') with check (user_id = auth.uid() and status = 'pending');
grant select, insert, update on public.verifications to authenticated;
-- Al aprobar una verificación en el panel (status = 'approved'), el perfil queda verificado solo
create or replace function public.apply_verification() returns trigger language plpgsql security definer set search_path = public as $$
begin
  update profiles set verified = (new.status = 'approved') where id = new.user_id;
  return new;
end $$;
drop trigger if exists apply_verification on public.verifications;
create trigger apply_verification after update of status on public.verifications for each row execute function public.apply_verification();

-- 2) Mensajes: leído y fotos
alter table public.messages add column if not exists image text;
alter table public.messages drop constraint if exists messages_image_path;
alter table public.messages add constraint messages_image_path check (image is null or image like match_id::text || '/' || sender_id::text || '/%');
create or replace function public.mark_read(p_match uuid) returns void language sql security definer set search_path = public as $$
  update messages set read_at = now()
  where match_id = p_match and sender_id <> auth.uid() and read_at is null
    and exists (select 1 from matches m where m.id = p_match and auth.uid() in (m.user_a, m.user_b));
$$;
revoke all on function public.mark_read(uuid) from public, anon;
grant execute on function public.mark_read(uuid) to authenticated;

-- 3) Quién te ha dado like
create or replace function public.likes_me() returns setof jsonb language sql stable security definer set search_path = public as $$
  select to_jsonb(x) from (
    select p.id, p.name, p.birth_year, p.country, p.languages, p.camino, p.stage, p.pace, p.modes, p.bio, p.last_seen,
           p.gender, p.seek, p.photos, p.verified, s.mode, s.action
    from swipes s join profiles p on p.id = s.from_id
    where s.to_id = auth.uid() and s.action in ('like','super')
      and not exists (select 1 from swipes m where m.from_id = auth.uid() and m.to_id = s.from_id and m.mode = s.mode)
      and not public.is_blocked(auth.uid(), s.from_id)
    order by s.created_at desc limit 100) x;
$$;
revoke all on function public.likes_me() from public, anon;
grant execute on function public.likes_me() to authenticated;

-- 4) Chat de grupo de las quedadas
create table if not exists public.meetup_messages(
  id bigint generated always as identity primary key,
  meetup_id uuid not null references public.meetups(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade default auth.uid(),
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now());
create index if not exists meetup_messages_m on public.meetup_messages(meetup_id, created_at);
alter table public.meetup_messages enable row level security;
drop policy if exists "grupo leer" on public.meetup_messages;
create policy "grupo leer" on public.meetup_messages for select to authenticated
  using (exists (select 1 from meetup_members mm where mm.meetup_id = meetup_messages.meetup_id and mm.user_id = auth.uid()));
drop policy if exists "grupo escribir" on public.meetup_messages;
create policy "grupo escribir" on public.meetup_messages for insert to authenticated
  with check (sender_id = auth.uid() and exists (select 1 from meetup_members mm where mm.meetup_id = meetup_messages.meetup_id and mm.user_id = auth.uid()));
grant select, insert on public.meetup_messages to authenticated;

-- 5) Almacenamiento: selfies de verificación (privado) y fotos del chat (solo la pareja del match)
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('verif','verif',false,3145728,array['image/jpeg','image/png','image/webp']),
       ('chat','chat',false,3145728,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists "xl verif subir" on storage.objects;
drop policy if exists "xl verif ver" on storage.objects;
drop policy if exists "xl chat subir" on storage.objects;
drop policy if exists "xl chat ver" on storage.objects;
create policy "xl verif subir" on storage.objects for insert to authenticated with check (bucket_id='verif' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "xl verif ver" on storage.objects for select to authenticated using (bucket_id='verif' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "xl chat subir" on storage.objects for insert to authenticated with check (bucket_id='chat' and (storage.foldername(name))[2]=auth.uid()::text
  and exists (select 1 from public.matches m where m.id::text=(storage.foldername(name))[1] and auth.uid() in (m.user_a,m.user_b) and not public.is_blocked(m.user_a,m.user_b)));
create policy "xl chat ver" on storage.objects for select to authenticated using (bucket_id='chat'
  and exists (select 1 from public.matches m where m.id::text=(storage.foldername(name))[1] and auth.uid() in (m.user_a,m.user_b)));

-- 6) Notificaciones push
create table if not exists public.push_subs(
  endpoint text primary key,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  p256dh text not null,
  auth text not null,
  lang text default 'es',
  created_at timestamptz not null default now());
alter table public.push_subs enable row level security;
drop policy if exists "push propias" on public.push_subs;
create policy "push propias" on public.push_subs for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update, delete on public.push_subs to authenticated;
create table if not exists public.push_log(tbl text not null, rid text not null, at timestamptz not null default now(), primary key (tbl, rid));
alter table public.push_log enable row level security;
revoke all on public.push_log from anon, authenticated;

create extension if not exists pg_net with schema extensions;
create or replace function public.notify_push() returns trigger language plpgsql security definer set search_path = public, extensions as $$
begin
  begin
    perform net.http_post(
      url := 'https://bvvtizzwafehrcmergrw.supabase.co/functions/v1/push',
      body := jsonb_build_object('table', TG_TABLE_NAME, 'id', NEW.id::text),
      headers := '{"Content-Type":"application/json"}'::jsonb);
  exception when others then null;
  end;
  return NEW;
end $$;
drop trigger if exists push_messages on public.messages;
create trigger push_messages after insert on public.messages for each row execute function public.notify_push();
drop trigger if exists push_matches on public.matches;
create trigger push_matches after insert on public.matches for each row execute function public.notify_push();
drop trigger if exists push_gifts on public.gifts;
create trigger push_gifts after insert on public.gifts for each row execute function public.notify_push();
drop trigger if exists push_group on public.meetup_messages;
create trigger push_group after insert on public.meetup_messages for each row execute function public.notify_push();

-- 7) Tiempo real para el chat de grupo
do $$ begin
  alter publication supabase_realtime add table public.meetup_messages;
exception when others then null;
end $$;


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


-- XACOBEUS LOVE · TODO EN UNO: modo bici, modo familia, alojamientos y ocio (con datos de prueba), credencial con sellos, vídeo de perfil, avisos de quedadas y alertas, y registro de errores. Se puede ejecutar varias veces.
create table if not exists public.negocios(id uuid primary key default gen_random_uuid(),kind text not null,category text,name text not null,town text not null,camino text not null default 'Camino Francés',stage int,price_eur numeric,phone text,url text,description text,lat double precision,lng double precision,starts_at timestamptz,ends_at timestamptz,test boolean not null default false,created_at timestamptz not null default now());
alter table public.negocios add column if not exists lat double precision;alter table public.negocios add column if not exists lng double precision;alter table public.negocios add column if not exists starts_at timestamptz;alter table public.negocios add column if not exists ends_at timestamptz;alter table public.negocios add column if not exists test boolean not null default false;
create index if not exists negocios_camino on public.negocios(camino,stage);
alter table public.negocios drop constraint if exists negocios_kind_check;
alter table public.negocios add constraint negocios_kind_check check (kind in ('hotel','rural','pension','hostal','camping','caravana','ocio','bici','traslado','util'));
create table if not exists public.albergues(id uuid primary key default gen_random_uuid(),name text not null,town text,camino text,stage int,beds_free int,beds_total int,price_eur numeric);
create table if not exists public.menus(id uuid primary key default gen_random_uuid(),restaurant text not null,town text,price_eur numeric,items text);
alter table public.albergues add column if not exists test boolean not null default false;alter table public.menus add column if not exists test boolean not null default false;
do $$ declare t text; begin foreach t in array array['negocios','albergues','menus'] loop
 execute format('alter table public.%I enable row level security',t);
 execute format('drop policy if exists %I on public.%I',t||' leer',t);
 execute format('create policy %I on public.%I for select to anon, authenticated using (true)',t||' leer',t);
 execute format('grant select on public.%I to anon, authenticated',t);
 execute format('delete from public.%I where test',t); end loop; end $$;
drop table if exists pg_temp.xt;create temp table xt(cam text,town text,st int,lat float8,lng float8);
insert into xt values ('Camino Francés','Sarria',1,42.781,-7.414),('Camino Francés','Portomarín',2,42.807,-7.616),('Camino Francés','Palas de Rei',3,42.873,-7.869),('Camino Francés','Arzúa',4,42.927,-8.163),('Camino Francés','O Pedrouzo',5,42.905,-8.36),('Camino Francés','Santiago de Compostela',6,42.8806,-8.5448),
('Camino Portugués','Tui',1,42.047,-8.644),('Camino Portugués','O Porriño',2,42.161,-8.62),('Camino Portugués','Redondela',3,42.283,-8.609),('Camino Portugués','Pontevedra',4,42.431,-8.644),('Camino Portugués','Caldas de Reis',5,42.604,-8.642),('Camino Portugués','Padrón',6,42.739,-8.66),('Camino Portugués','Santiago de Compostela',7,42.8806,-8.5448);
insert into public.albergues(name,town,camino,stage,beds_free,beds_total,price_eur,test)
select (array['Albergue A Vieira','Albergue O Peregrino Feliz','Albergue Casa da Pedra','Albergue Os Carballos','Albergue Ruta Xacobea'])[(st+k)%5+1]||' · prueba',town,cam,st,(array[0,2,5,9,14,15])[(st*3+k*5+length(town))%6+1],(array[20,30,40,60])[(st+k*2)%4+1],(array[10,12,15])[(st+k)%3+1],true from xt,generate_series(0,1) k;
insert into public.negocios(kind,category,name,town,camino,stage,price_eur,description,test)
select h.kind,null,h.n||' · prueba',town,cam,st,h.p+5*(st%3),h.d,true from xt join (values (0,'hotel','Hotel Rúa Vella',65,'Habitaciones dobles con baño, desayuno incluido.'),(1,'rural','Casa Rural O Muíño',55,'Casa de piedra con jardín y cena casera bajo reserva.'),(2,'pension','Pensión A Fonte',35,'Habitaciones sencillas y limpias en el centro.'),(3,'hostal','Hostal Camiño Real',40,'Recepción 24 h y lavandería para peregrinos.')) h(i,kind,n,p,d) on h.i<>st%4
union all select 'ocio',o.c,o.n||' · prueba',town,cam,st,o.p,o.d,true from xt join (values (0,'bar','Café-Bar O Cruceiro',3,'Café, bocadillos y sello para la credencial.'),(1,'bodega','Bodega Terra Galega',8,'Cata de vino gallego con tapa.'),(2,'museo','Museo do Camiño',4,'Historia del Camino y de los peregrinos.'),(3,'act','Ruta guiada al atardecer',12,'Paseo de 90 minutos con guía local.'),(4,'spa','Masajes para peregrinos',25,'Masaje de piernas y pies tras la etapa.'),(5,'tienda','Tienda do Peregrino',5,'Mochilas, chubasqueros, tiritas y recuerdos.')) o(i,c,n,p,d) on (o.i+st)%6<4;
insert into public.negocios(kind,category,name,town,camino,stage,price_eur,description,lat,lng,starts_at,ends_at,test)
select 'camping',null,'Camping O Souto · prueba',town,cam,st,18,'Parcelas con sombra, duchas calientes y bungalows.',lat+.012,lng-.01,null::timestamptz,null::timestamptz,true from xt where st%2=1
union all select 'caravana',null,'Área de autocaravanas · prueba',town,cam,st,8,'Agua, vaciado de grises y electricidad. Máximo 48 h.',lat-.006,lng-.007,null,null,true from xt where st%2=0
union all select 'ocio','disco',(case (st/2)%2 when 0 then 'Pub O Faiado' else 'Discoteca A Lúa' end)||' · prueba',town,cam,st,(case (st/2)%2 when 0 then 4 else 8 end),(case (st/2)%2 when 0 then 'Música, copas y ambiente peregrino hasta las 2.' else 'Sesiones de DJ los fines de semana.' end),lat+.004,lng+.005,null,null,true from xt where st%2=0
union all select 'ocio','evento',(array['Verbena popular','Fiesta del pulpo','Concierto de gaitas'])[st%3+1]||' · prueba',town,cam,st,null,(array['Orquesta y fuegos hasta la madrugada.','Pulpo, música tradicional y baile en la plaza.','Banda de gaitas al aire libre, entrada libre.'])[st%3+1],lat-.003,lng+.004,
 (date_trunc('day',now() at time zone 'Europe/Madrid')+make_interval(days=>(st*3)%20+1,hours=>21)) at time zone 'Europe/Madrid',(date_trunc('day',now() at time zone 'Europe/Madrid')+make_interval(days=>(st*3)%20+2,hours=>2)) at time zone 'Europe/Madrid',true from xt where st%2=1;
insert into public.menus(restaurant,town,price_eur,items,test)
select m.n||' · prueba',town,m.p,m.it,true from xt join (values (0,'Mesón O Recanto',12,'Caldo gallego · Pulpo á feira · Tarta de Santiago · Pan, vino y agua'),(1,'Restaurante A Lareira',13,'Ensalada · Lacón con grelos · Flan casero · Pan, vino y agua'),(2,'Casa de comidas O Forno',11,'Sopa · Merluza a la gallega · Fruta · Pan, vino y agua')) m(i,n,p,it) on m.i<>st%3;
-- credencial con sellos
create table if not exists public.sellos(user_id uuid not null default auth.uid() references auth.users on delete cascade,ref text not null check (char_length(ref)<=80),name text check (char_length(name)<=120),town text check (char_length(town)<=80),kind text check (char_length(kind)<=20),at timestamptz not null default now(),primary key(user_id,ref));
alter table public.sellos enable row level security;drop policy if exists "sellos propios" on public.sellos;
create policy "sellos propios" on public.sellos for all to authenticated using (user_id=auth.uid()) with check (user_id=auth.uid());
grant select,insert,delete on public.sellos to authenticated;
-- vídeo de perfil
alter table public.profiles add column if not exists video text;alter table public.profiles drop constraint if exists profiles_video_ok;
alter table public.profiles add constraint profiles_video_ok check (video is null or video like 'https://bvvtizzwafehrcmergrw.supabase.co/storage/v1/object/public/videos/%');
grant select (video), update (video) on public.profiles to authenticated;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values ('videos','videos',true,20971520,array['video/mp4','video/webm','video/quicktime'])
on conflict (id) do update set public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists "xl videos ver" on storage.objects;drop policy if exists "xl videos subir" on storage.objects;drop policy if exists "xl videos borrar" on storage.objects;
create policy "xl videos ver" on storage.objects for select to authenticated using (bucket_id='videos');
create policy "xl videos subir" on storage.objects for insert to authenticated with check (bucket_id='videos' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "xl videos borrar" on storage.objects for delete to authenticated using (bucket_id='videos' and (storage.foldername(name))[1]=auth.uid()::text);
-- avisos al móvil de quedadas y alertas
create extension if not exists pg_net with schema extensions;
create or replace function public.notify_push() returns trigger language plpgsql security definer set search_path=public,extensions as $$
begin begin perform net.http_post(url:='https://bvvtizzwafehrcmergrw.supabase.co/functions/v1/push',body:=jsonb_build_object('table',TG_TABLE_NAME,'id',NEW.id::text),headers:='{"Content-Type":"application/json"}'::jsonb); exception when others then null; end; return NEW; end $$;
do $$ declare t text; begin foreach t in array array['messages','matches','gifts','meetup_messages','meetups','alerts'] loop
 if to_regclass('public.'||t) is not null then execute format('drop trigger if exists %I on public.%I','push_'||t,t);
  execute format('create trigger %I after insert on public.%I for each row execute function public.notify_push()','push_'||t,t); end if; end loop; end $$;
-- administradores (antes que el registro de errores, que lo necesita)
create table if not exists public.admins(user_id uuid primary key references auth.users(id) on delete cascade, created_at timestamptz default now());
alter table public.admins enable row level security;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;
grant execute on function public.is_admin() to authenticated;
-- registro de errores de la app
create table if not exists public.app_errors(id uuid primary key default gen_random_uuid(),user_id uuid default auth.uid(),msg text not null check (char_length(msg)<=500),src text check (char_length(src)<=300),line int,stack text check (char_length(stack)<=2000),ua text check (char_length(ua)<=300),lang text check (char_length(lang)<=10),tab text check (char_length(tab)<=20),ver text check (char_length(ver)<=20),url text check (char_length(url)<=200),at timestamptz,created_at timestamptz not null default now());
alter table public.app_errors enable row level security;drop policy if exists "errores enviar" on public.app_errors;
create policy "errores enviar" on public.app_errors for insert to anon,authenticated with check (user_id is null or user_id=auth.uid());
grant insert on public.app_errors to anon,authenticated;
drop policy if exists "errores admin ver" on public.app_errors;drop policy if exists "errores admin borrar" on public.app_errors;
do $$ begin if to_regprocedure('public.is_admin()') is not null then
 create policy "errores admin ver" on public.app_errors for select to authenticated using (public.is_admin());
 create policy "errores admin borrar" on public.app_errors for delete to authenticated using (public.is_admin());
 grant select,delete on public.app_errors to authenticated; end if; end $$;
delete from public.app_errors where created_at<now()-interval '30 days';
-- modo bici
alter table public.profiles add column if not exists bike boolean not null default false;
grant select (bike), update (bike) on public.profiles to authenticated;
do $$ declare c record; begin
 for c in select conname from pg_constraint where conrelid='public.meetups'::regclass and contype='c' and pg_get_constraintdef(oid) ilike '%type%' loop execute format('alter table public.meetups drop constraint %I',c.conname); end loop;
 if to_regclass('public.alerts') is not null then
  for c in select conname from pg_constraint where conrelid='public.alerts'::regclass and contype='c' and pg_get_constraintdef(oid) ilike '%kind%' loop execute format('alter table public.alerts drop constraint %I',c.conname); end loop;
  alter table public.alerts add constraint alerts_kind_check check (kind in ('animal','power','tree','path','weather','suspicious','fight','accident','bike','bikehelp','other'));
 end if;
 if to_regclass('public.negocios') is not null then
  alter table public.negocios drop constraint if exists negocios_kind_check;
  alter table public.negocios add constraint negocios_kind_check check (kind in ('hotel','rural','pension','hostal','camping','caravana','ocio','bici','traslado','util'));
  delete from public.negocios where test and kind='bici';
  insert into public.negocios(kind,category,name,town,camino,stage,price_eur,description,test)
  select 'bici',b.c,b.n||' · prueba',x.town,x.cam,x.st,b.p,b.d,true from (values
   ('Camino Francés','Sarria',1),('Camino Francés','Portomarín',2),('Camino Francés','Palas de Rei',3),('Camino Francés','Arzúa',4),('Camino Francés','O Pedrouzo',5),('Camino Francés','Santiago de Compostela',6),
   ('Camino Portugués','Tui',1),('Camino Portugués','O Porriño',2),('Camino Portugués','Redondela',3),('Camino Portugués','Pontevedra',4),('Camino Portugués','Caldas de Reis',5),('Camino Portugués','Padrón',6),('Camino Portugués','Santiago de Compostela',7)) x(cam,town,st)
  join (values (0,'taller','Ciclos do Camiño',15,'Reparación al momento de pinchazos, cadenas y frenos.'),(1,'alquiler','Bicis Xacobeas',25,'Alquiler de bicis de montaña y eléctricas por días, con recogida en Santiago.'),(2,'guarda','Garaxe Peregrino',3,'Guardabicis vigilado, manguera para lavar y herramientas.')) b(i,c,n,p,d) on (b.i+x.st)%3<>2 or b.i=0;
 end if;
end $$;
-- modo familia
alter table public.profiles add column if not exists family boolean not null default false;
alter table public.profiles add column if not exists invisible boolean not null default false;
grant select (family, invisible), update (family, invisible) on public.profiles to authenticated;
-- invisible: solo te ven tú, las personas con las que ya coincidiste, tus compañeros de quedada y los administradores
create or replace function public.can_see_hidden(p uuid) returns boolean language sql stable security definer set search_path = public as $$
  select p = auth.uid()
    or exists (select 1 from matches m where (m.user_a = auth.uid() and m.user_b = p) or (m.user_b = auth.uid() and m.user_a = p))
    or exists (select 1 from meetup_members a join meetup_members b on b.meetup_id = a.meetup_id where a.user_id = auth.uid() and b.user_id = p)
    or exists (select 1 from admins where user_id = auth.uid());
$$;
revoke all on function public.can_see_hidden(uuid) from public, anon;
grant execute on function public.can_see_hidden(uuid) to authenticated;
drop policy if exists profiles_invisible on public.profiles;
create policy profiles_invisible on public.profiles as restrictive for select to anon, authenticated
  using (not invisible or (auth.uid() is not null and public.can_see_hidden(id)));
-- en modo familia no hay citas +18
create or replace function public.family_no_date() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.family then new.modes := array_remove(new.modes, 'date'); end if;
  return new;
end $$;
drop trigger if exists family_no_date on public.profiles;
create trigger family_no_date before insert or update on public.profiles for each row execute function public.family_no_date();



-- XACOBEUS LOVE · Traslados y servicios útiles para el peregrino, y alta de negocios desde el panel de administración.
-- Se puede ejecutar varias veces. Los datos «· prueba» se borran al lanzar con el SQL de borrar pruebas.

-- 1) tipos de negocio nuevos: traslados (mochila, bici, taxi…) y útil (salud, lavandería, material, comida…)
alter table public.negocios drop constraint if exists negocios_kind_check;
alter table public.negocios add constraint negocios_kind_check check (kind in ('hotel','rural','pension','hostal','camping','caravana','ocio','bici','traslado','util'));

-- 2) el administrador puede dar de alta, cambiar y borrar negocios desde el panel
drop policy if exists "negocios admin alta" on public.negocios;
drop policy if exists "negocios admin cambiar" on public.negocios;
drop policy if exists "negocios admin borrar" on public.negocios;
create policy "negocios admin alta" on public.negocios for insert to authenticated with check (public.is_admin());
create policy "negocios admin cambiar" on public.negocios for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "negocios admin borrar" on public.negocios for delete to authenticated using (public.is_admin());
grant insert, update, delete on public.negocios to authenticated;

-- 3) datos de prueba en el Camino Francés y el Portugués (tramo final)
delete from public.negocios where test and kind in ('traslado','util');
insert into public.negocios(kind,category,name,town,camino,stage,price_eur,description,test)
select x.k, x.c, x.n || ' · prueba', t.town, t.cam, t.st, x.p, x.d, true
from (values
  ('Camino Francés','Sarria',1),('Camino Francés','Portomarín',2),('Camino Francés','Palas de Rei',3),('Camino Francés','Arzúa',4),('Camino Francés','O Pedrouzo',5),('Camino Francés','Santiago de Compostela',6),
  ('Camino Portugués','Tui',1),('Camino Portugués','O Porriño',2),('Camino Portugués','Redondela',3),('Camino Portugués','Pontevedra',4),('Camino Portugués','Caldas de Reis',5),('Camino Portugués','Padrón',6),('Camino Portugués','Santiago de Compostela',7)
) t(cam,town,st)
join (values
  -- en todos los pueblos
  ('traslado','mochila','Mochila Viajera',5,'Recogida en tu alojamiento a las 8:00 y entrega en el de la próxima etapa. Hasta 15 kg.','*'),
  ('traslado','taxi','Taxi Peregrino',30,'Si te lesionas o hace muy mal tiempo, te acercamos a la siguiente etapa. Furgoneta para grupos y bicis.','*'),
  ('util','farmacia','Farmacia do Camiño',null,'Ampollas, vendajes y protectores. Te aconsejamos para los pies.','*'),
  ('util','lavand','Lavandería Concha',4,'Lavado y secado en 1 hora. Autoservicio abierto hasta las 22:00.','*'),
  ('util','super','Súper Peregrino',null,'Fruta, bocadillos y agua desde las 7:30, también en domingo.','*'),
  ('util','desayuno','Café Alba',4,'Desayuno de peregrino desde las 6:00: café, tostada y zumo.','*'),
  -- solo en algunos pueblos
  ('traslado','bicitras','Bici Exprés',15,'Llevamos tu bici a la próxima etapa o a tu casa al acabar el Camino.','inicio_fin'),
  ('traslado','inicio','Bus al Camino',12,'Autobuses desde el aeropuerto y la estación hasta el inicio de tu Camino.','inicio_fin'),
  ('traslado','cajas','Cajas Bici',10,'Cajas y embalaje para volver con la bici en tren o avión.','fin'),
  ('util','correos','Envíos a Casa',20,'Mándate a casa lo que te sobra: ropa, recuerdos o la mochila entera.','inicio_fin'),
  ('util','visitas','Visitas a la Catedral',12,'Cubiertas, museo y misa del peregrino con guía.','fin'),
  ('util','guia','Excursión a Fisterra',35,'Día completo a Fisterra y Muxía en autobús, con guía.','fin'),
  ('util','montana','Tienda Ruta',null,'Botas, chubasqueros, bastones y calcetines técnicos.','inicio_mitad'),
  ('util','alqmat','Alquila tu Equipo',8,'Bastones, sacos y mochilas por días. Devuelves en Santiago.','inicio'),
  ('util','fisio','Fisio Camino',35,'Masaje de piernas y tratamiento de tendinitis para peregrinos.','mitad'),
  ('util','podo','Podólogo del Camino',25,'Curamos ampollas y uñas para que sigas caminando.','mitad'),
  ('util','dieta','Cocina Libre',12,'Menús sin gluten, veganos y halal.','mitad'),
  ('util','oficial','Albergue Punto Oficial',null,'Camisetas, vieiras pintadas y recuerdos oficiales de XACOBEUS LOVE.','inicio_fin')
) x(k,c,n,p,d,w)
on x.w = '*'
  or (x.w = 'inicio' and t.st = 1)
  or (x.w = 'fin' and t.town = 'Santiago de Compostela')
  or (x.w = 'inicio_fin' and (t.st = 1 or t.town = 'Santiago de Compostela'))
  or (x.w = 'inicio_mitad' and t.st in (1, 4))
  or (x.w = 'mitad' and t.st in (3, 4));


-- XACOBEUS LOVE · Tienda oficial: el peregrino encarga recuerdos desde la app y se los llevas a su hotel en Santiago.
-- Se paga al entregar. Se puede ejecutar varias veces.

-- productos (los precios y lo que está a la venta los cambias tú desde el panel)
create table if not exists public.tienda_productos(
  code text primary key,
  name text not null,
  price_eur numeric(6,2),
  sizes text[],            -- tallas, si las tiene
  colors text[],           -- colores, si los tiene
  active boolean not null default true,
  sort int not null default 0);
alter table public.tienda_productos enable row level security;
drop policy if exists "productos ver" on public.tienda_productos;
create policy "productos ver" on public.tienda_productos for select to anon, authenticated using (true);
drop policy if exists "productos admin" on public.tienda_productos;
create policy "productos admin" on public.tienda_productos for all to authenticated using (public.is_admin()) with check (public.is_admin());
alter table public.tienda_productos add column if not exists colors text[];
grant select on public.tienda_productos to anon, authenticated;
grant insert, update, delete on public.tienda_productos to authenticated;
insert into public.tienda_productos(code,name,price_eur,sizes,colors,active,sort) values
  ('camiseta','Camiseta XACOBEUS LOVE',null,array['S','M','L','XL','XXL'],array['azul','negro','rojo','verde','amarillo','marino','morado','naranja'],true,1),
  ('vieira','Vieira pintada azul y verde para colgar',null,null,null,true,2),
  ('mascota','Mascota de madera',null,null,null,false,3)
on conflict (code) do nothing;
update public.tienda_productos set colors = array['azul','negro','rojo','verde','amarillo','marino','morado','naranja'] where code='camiseta' and colors is null;

-- pedidos
create table if not exists public.tienda_pedidos(
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  items jsonb not null,               -- [{code,name,qty,size}]
  name text not null check (char_length(name) between 1 and 80),
  contact text not null check (char_length(contact) between 3 and 80),
  hotel text not null check (char_length(hotel) between 2 and 120),
  arrival date not null,
  note text check (note is null or char_length(note) <= 300),
  status text not null default 'nuevo' check (status in ('nuevo','preparado','entregado','cancelado')),
  created_at timestamptz not null default now());
alter table public.tienda_pedidos enable row level security;
drop policy if exists "pedidos crear" on public.tienda_pedidos;
create policy "pedidos crear" on public.tienda_pedidos for insert to authenticated
  with check (user_id = auth.uid() and status = 'nuevo' and jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 20
    and (select count(*) from public.tienda_pedidos p where p.user_id = auth.uid() and p.created_at > now() - interval '1 day') < 5);
drop policy if exists "pedidos ver" on public.tienda_pedidos;
create policy "pedidos ver" on public.tienda_pedidos for select to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists "pedidos cancelar" on public.tienda_pedidos;
create policy "pedidos cancelar" on public.tienda_pedidos for update to authenticated
  using (user_id = auth.uid() and status = 'nuevo') with check (user_id = auth.uid() and status = 'cancelado');
drop policy if exists "pedidos admin" on public.tienda_pedidos;
create policy "pedidos admin" on public.tienda_pedidos for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "pedidos admin borrar" on public.tienda_pedidos;
create policy "pedidos admin borrar" on public.tienda_pedidos for delete to authenticated using (public.is_admin());
grant select, insert on public.tienda_pedidos to authenticated;
grant update (status) on public.tienda_pedidos to authenticated;
grant delete on public.tienda_pedidos to authenticated;

-- cualquier negocio afiliado (albergue, alojamiento, bar, punto de encuentro…) puede ser punto de venta oficial
alter table public.negocios add column if not exists punto_venta boolean not null default false;
update public.negocios set punto_venta = true where test and kind = 'ocio' and category = 'bar' and town in ('Sarria','Tui','Santiago de Compostela');

-- aviso al móvil del administrador con cada encargo nuevo
do $$ begin
  if to_regprocedure('public.notify_push()') is not null then
    drop trigger if exists push_tienda_pedidos on public.tienda_pedidos;
    create trigger push_tienda_pedidos after insert on public.tienda_pedidos for each row execute function public.notify_push();
  end if;
end $$;


-- XACOBEUS LOVE · blindaje de seguridad (revisión independiente). Se puede ejecutar varias veces.

-- 1) Administrador: solo quien tiene el código que sale al ejecutar este SQL en Supabase puede hacerse administrador
create table if not exists public.admin_code(code text primary key, created_at timestamptz default now());
alter table public.admin_code enable row level security;
revoke all on public.admin_code from anon, authenticated;
insert into public.admin_code(code) select upper(substr(md5(random()::text || clock_timestamp()::text), 1, 10)) where not exists (select 1 from public.admin_code);
create or replace function public.claim_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;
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

-- 2) Cuentas de prueba: la contraseña publicada deja de valer
do $$ begin
  update auth.users set encrypted_password = extensions.crypt(md5(random()::text || clock_timestamp()::text), extensions.gen_salt('bf'))
  where email like 'prueba__@xacobeuslove.com';
exception when others then null; end $$;

-- 3) Mensajes: quien los envía solo puede borrarlos, nunca cambiar lo que dicen
create or replace function public.msg_only_delete() returns trigger language plpgsql as $$
begin
  if current_user in ('authenticated','anon') then
    if not new.deleted then raise exception 'solo se puede borrar'; end if;
    new.body := '·'; new.image := null;
  end if;
  return new;
end $$;
drop trigger if exists msg_only_delete on public.messages;
create trigger msg_only_delete before update of body, deleted on public.messages for each row execute function public.msg_only_delete();

-- 4) Fotos «ver una vez»: tras abrirla, quien la recibe ya no puede volver a descargarla
drop policy if exists "xl chat ver" on storage.objects;
create policy "xl chat ver" on storage.objects for select to authenticated using (bucket_id='chat'
  and exists (select 1 from public.matches m where m.id::text=(storage.foldername(name))[1] and auth.uid() in (m.user_a,m.user_b))
  and not exists (select 1 from public.messages x where x.image = name and x.img_kind = 'once' and x.sender_id <> auth.uid()
                  and x.viewed_at is not null and x.viewed_at < now() - interval '2 minutes'));

-- 5) Fotos y vídeos de perfil: nadie puede listar los archivos de los demás (los enlaces públicos siguen funcionando)
drop policy if exists "xl fotos ver" on storage.objects;
create policy "xl fotos ver" on storage.objects for select to authenticated using (bucket_id='fotos' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "xl videos ver" on storage.objects;
create policy "xl videos ver" on storage.objects for select to authenticated using (bucket_id='videos' and (storage.foldername(name))[1]=auth.uid()::text);

-- 6) Perfil verificado: tampoco se puede marcar al crear el perfil
create or replace function public.protect_verified() returns trigger language plpgsql as $$
begin
  if current_user in ('authenticated','anon') then
    if tg_op = 'INSERT' then new.verified := false;
    elsif new.verified is distinct from old.verified then new.verified := old.verified; end if;
  end if;
  return new;
end $$;
drop trigger if exists protect_verified on public.profiles;
create trigger protect_verified before insert or update on public.profiles for each row execute function public.protect_verified();

-- 7) Fotos de perfil: solo se aceptan fotos subidas a la app (evita enlaces espía a otras webs)
create or replace function public.clean_photos() returns trigger language plpgsql as $$
begin
  if new.photos is not null then
    new.photos := array(select p from unnest(new.photos) p where p like 'https://bvvtizzwafehrcmergrw.supabase.co/storage/v1/object/public/fotos/%' or p like 'media/%');
  end if;
  return new;
end $$;
do $$ begin
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='profiles' and column_name='photos') then
    drop trigger if exists clean_photos on public.profiles;
    create trigger clean_photos before insert or update of photos on public.profiles for each row execute function public.clean_photos();
  end if;
end $$;

-- 8) Verificación: el selfie tiene que ser tuyo
drop policy if exists "verif enviar" on public.verifications;
create policy "verif enviar" on public.verifications for insert to authenticated with check (user_id = auth.uid() and status = 'pending' and path like auth.uid()::text || '/%');
drop policy if exists "verif repetir" on public.verifications;
create policy "verif repetir" on public.verifications for update to authenticated using (user_id = auth.uid() and status <> 'approved') with check (user_id = auth.uid() and status = 'pending' and path like auth.uid()::text || '/%');

-- 9) Quedadas: como mucho 5 por hora y persona (evita avisos masivos)
do $$ begin
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='meetups' and column_name='created_at') then
    drop policy if exists meetups_ritmo on public.meetups;
    create policy meetups_ritmo on public.meetups as restrictive for insert to authenticated
      with check ((select count(*) from public.meetups q where q.creator_id = auth.uid() and q.created_at > now() - interval '1 hour') < 5);
  end if;
end $$;

-- 10) Modo invisible: solo te ven quienes coincidieron contigo, quien creó la quedada a la que te apuntaste
--     o quien se apuntó a una quedada tuya (apuntarse a cualquier quedada ya no basta)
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
drop policy if exists profiles_invisible_anon on public.profiles;
create policy profiles_invisible_anon on public.profiles as restrictive for select to anon using (not invisible);

-- 11) Quedadas: el tipo vuelve a estar controlado
do $$ begin
  alter table public.meetups drop constraint if exists meetups_type_check;
  update public.meetups set type = 'walk' where type is null or type not in ('walk','dine','bike','fam');
  alter table public.meetups add constraint meetups_type_check check (type in ('walk','dine','bike','fam'));
exception when others then null; end $$;

-- 12) Registro de errores: como mucho 30 por minuto en total desde fuera (evita que lo llenen de basura)
create or replace function public.errors_last_minute() returns bigint language sql stable security definer set search_path = public as $$
  select count(*) from app_errors where created_at > now() - interval '1 minute';
$$;
do $$ begin
  if to_regclass('public.app_errors') is not null then
    grant execute on function public.errors_last_minute() to anon, authenticated;
    drop policy if exists app_errors_ritmo on public.app_errors;
    create policy app_errors_ritmo on public.app_errors as restrictive for insert to anon, authenticated
      with check (public.errors_last_minute() < 30);
  end if;
end $$;

-- 13) Avisos al móvil: los ya enviados se limpian solos a los 14 días (la clave del servidor se conserva)
do $$ begin
  if to_regclass('public.push_log') is not null then
    delete from public.push_log where tbl <> 'vapid' and at < now() - interval '14 days';
  end if;
end $$;

select 'XACOBEUS LOVE: todo activado ✓' as resultado, (select code from public.admin_code limit 1) as codigo_admin;
