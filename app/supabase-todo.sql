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
select 'XACOBEUS LOVE: todo activado ✓' as resultado;
