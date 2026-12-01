-- XACOBEUS LOVE · Alojamientos, ocio, albergues y menús
-- 1) Crea la tabla de negocios (alojamientos y ocio) si no existe y la deja visible en la app.
-- 2) Añade datos de PRUEBA en todos los pueblos del Camino Francés y del Portugués.
-- Se puede ejecutar varias veces: borra y vuelve a crear solo las filas de prueba.

create table if not exists public.negocios(
  id uuid primary key default gen_random_uuid(),
  kind text not null,
  category text,
  name text not null,
  town text not null,
  camino text not null default 'Camino Francés',
  stage int,
  price_eur numeric,
  phone text,
  url text,
  description text,
  lat double precision,
  lng double precision,
  starts_at timestamptz,
  ends_at timestamptz,
  test boolean not null default false,
  created_at timestamptz not null default now());
create index if not exists negocios_camino on public.negocios(camino, stage);
alter table public.negocios drop constraint if exists negocios_kind_check;
alter table public.negocios add constraint negocios_kind_check check (kind in ('hotel','rural','pension','hostal','camping','caravana','ocio','bici','traslado','util'));
alter table public.negocios add column if not exists lat double precision;
alter table public.negocios add column if not exists lng double precision;
alter table public.negocios add column if not exists starts_at timestamptz;
alter table public.negocios add column if not exists ends_at timestamptz;
alter table public.negocios enable row level security;
drop policy if exists "negocios leer" on public.negocios;
create policy "negocios leer" on public.negocios for select to anon, authenticated using (true);
grant select on public.negocios to anon, authenticated;

create table if not exists public.albergues(id uuid primary key default gen_random_uuid(), name text not null, town text, camino text, stage int, beds_free int, beds_total int, price_eur numeric);
alter table public.albergues add column if not exists test boolean not null default false;
alter table public.albergues enable row level security;
drop policy if exists "albergues leer" on public.albergues;
create policy "albergues leer" on public.albergues for select to anon, authenticated using (true);
grant select on public.albergues to anon, authenticated;

create table if not exists public.menus(id uuid primary key default gen_random_uuid(), restaurant text not null, town text, price_eur numeric, items text);
alter table public.menus add column if not exists test boolean not null default false;
alter table public.menus enable row level security;
drop policy if exists "menus leer" on public.menus;
create policy "menus leer" on public.menus for select to anon, authenticated using (true);
grant select on public.menus to anon, authenticated;

delete from public.negocios where test;
delete from public.albergues where test;
delete from public.menus where test;

insert into public.albergues (name,town,camino,stage,beds_free,beds_total,price_eur,test) values
 ('Albergue O Peregrino Feliz · prueba','Sarria','Camino Francés',1,14,60,12,true),
 ('Albergue Casa da Pedra · prueba','Sarria','Camino Francés',1,14,60,15,true),
 ('Albergue Casa da Pedra · prueba','Portomarín','Camino Francés',2,9,60,15,true),
 ('Albergue Os Carballos · prueba','Portomarín','Camino Francés',2,14,30,10,true),
 ('Albergue Os Carballos · prueba','Palas de Rei','Camino Francés',3,15,30,12,true),
 ('Albergue Ruta Xacobea · prueba','Palas de Rei','Camino Francés',3,0,60,15,true),
 ('Albergue Ruta Xacobea · prueba','Arzúa','Camino Francés',4,0,20,15,true),
 ('Albergue A Vieira · prueba','Arzúa','Camino Francés',4,9,20,10,true),
 ('Albergue A Vieira · prueba','O Pedrouzo','Camino Francés',5,0,60,15,true),
 ('Albergue O Peregrino Feliz · prueba','O Pedrouzo','Camino Francés',5,15,30,12,true),
 ('Albergue O Peregrino Feliz · prueba','Santiago de Compostela','Camino Francés',6,9,20,12,true),
 ('Albergue Casa da Pedra · prueba','Santiago de Compostela','Camino Francés',6,15,30,15,true),
 ('Albergue O Peregrino Feliz · prueba','Tui','Camino Portugués',1,5,20,15,true),
 ('Albergue Casa da Pedra · prueba','Tui','Camino Portugués',1,0,40,10,true),
 ('Albergue Casa da Pedra · prueba','O Porriño','Camino Portugués',2,0,60,10,true),
 ('Albergue Os Carballos · prueba','O Porriño','Camino Portugués',2,2,20,15,true),
 ('Albergue Os Carballos · prueba','Redondela','Camino Portugués',3,15,30,10,true),
 ('Albergue Ruta Xacobea · prueba','Redondela','Camino Portugués',3,2,40,15,true),
 ('Albergue Ruta Xacobea · prueba','Pontevedra','Camino Portugués',4,0,60,10,true),
 ('Albergue A Vieira · prueba','Pontevedra','Camino Portugués',4,0,20,15,true),
 ('Albergue A Vieira · prueba','Caldas de Reis','Camino Portugués',5,9,30,15,true),
 ('Albergue O Peregrino Feliz · prueba','Caldas de Reis','Camino Portugués',5,5,20,10,true),
 ('Albergue O Peregrino Feliz · prueba','Padrón','Camino Portugués',6,14,40,15,true),
 ('Albergue Casa da Pedra · prueba','Padrón','Camino Portugués',6,0,30,12,true),
 ('Albergue Casa da Pedra · prueba','Santiago de Compostela','Camino Portugués',7,5,60,15,true),
 ('Albergue Os Carballos · prueba','Santiago de Compostela','Camino Portugués',7,0,40,10,true);

insert into public.negocios (kind,category,name,town,camino,stage,price_eur,description,test) values
 ('rural',null,'Casa Rural O Muíño · prueba','Sarria','Camino Francés',1,65,'Casa de piedra con jardín y cena casera bajo reserva.',true),
 ('hotel',null,'Hotel Rúa Vella · prueba','Sarria','Camino Francés',1,75,'Habitaciones dobles con baño, desayuno incluido.',true),
 ('hostal',null,'Hostal Camiño Real · prueba','Sarria','Camino Francés',1,40,'Recepción 24 h y lavandería para peregrinos.',true),
 ('ocio','bar','Café-Bar O Cruceiro · prueba','Sarria','Camino Francés',1,3,'Café, bocadillos y sello para la credencial.',true),
 ('ocio','act','Ruta guiada al atardecer · prueba','Sarria','Camino Francés',1,12,'Paseo de 90 minutos con guía local.',true),
 ('ocio','museo','Museo do Camiño · prueba','Sarria','Camino Francés',1,4,'Historia del Camino y de los peregrinos.',true),
 ('ocio','tienda','Tienda do Peregrino · prueba','Sarria','Camino Francés',1,5,'Mochilas, chubasqueros, tiritas y recuerdos.',true),
 ('hotel',null,'Hotel Rúa Vella · prueba','Portomarín','Camino Francés',2,65,'Habitaciones dobles con baño, desayuno incluido.',true),
 ('hostal',null,'Hostal Camiño Real · prueba','Portomarín','Camino Francés',2,40,'Recepción 24 h y lavandería para peregrinos.',true),
 ('pension',null,'Pensión A Fonte · prueba','Portomarín','Camino Francés',2,45,'Habitaciones sencillas y limpias en el centro.',true),
 ('ocio','bar','Café-Bar O Cruceiro · prueba','Portomarín','Camino Francés',2,3,'Café, bocadillos y sello para la credencial.',true),
 ('ocio','act','Ruta guiada al atardecer · prueba','Portomarín','Camino Francés',2,12,'Paseo de 90 minutos con guía local.',true),
 ('ocio','museo','Museo do Camiño · prueba','Portomarín','Camino Francés',2,4,'Historia del Camino y de los peregrinos.',true),
 ('ocio','bodega','Bodega Terra Galega · prueba','Portomarín','Camino Francés',2,8,'Cata de vino gallego con tapa.',true),
 ('hotel',null,'Hotel Rúa Vella · prueba','Palas de Rei','Camino Francés',3,70,'Habitaciones dobles con baño, desayuno incluido.',true),
 ('rural',null,'Casa Rural O Muíño · prueba','Palas de Rei','Camino Francés',3,65,'Casa de piedra con jardín y cena casera bajo reserva.',true),
 ('pension',null,'Pensión A Fonte · prueba','Palas de Rei','Camino Francés',3,35,'Habitaciones sencillas y limpias en el centro.',true),
 ('ocio','tienda','Tienda do Peregrino · prueba','Palas de Rei','Camino Francés',3,5,'Mochilas, chubasqueros, tiritas y recuerdos.',true),
 ('ocio','museo','Museo do Camiño · prueba','Palas de Rei','Camino Francés',3,4,'Historia del Camino y de los peregrinos.',true),
 ('ocio','spa','Masajes para peregrinos · prueba','Palas de Rei','Camino Francés',3,25,'Masaje de piernas y pies tras la etapa.',true),
 ('ocio','bar','Café-Bar O Cruceiro · prueba','Palas de Rei','Camino Francés',3,3,'Café, bocadillos y sello para la credencial.',true),
 ('pension',null,'Pensión A Fonte · prueba','Arzúa','Camino Francés',4,35,'Habitaciones sencillas y limpias en el centro.',true),
 ('rural',null,'Casa Rural O Muíño · prueba','Arzúa','Camino Francés',4,65,'Casa de piedra con jardín y cena casera bajo reserva.',true),
 ('hotel',null,'Hotel Rúa Vella · prueba','Arzúa','Camino Francés',4,65,'Habitaciones dobles con baño, desayuno incluido.',true),
 ('ocio','bodega','Bodega Terra Galega · prueba','Arzúa','Camino Francés',4,8,'Cata de vino gallego con tapa.',true),
 ('ocio','tienda','Tienda do Peregrino · prueba','Arzúa','Camino Francés',4,5,'Mochilas, chubasqueros, tiritas y recuerdos.',true),
 ('ocio','bar','Café-Bar O Cruceiro · prueba','Arzúa','Camino Francés',4,3,'Café, bocadillos y sello para la credencial.',true),
 ('ocio','spa','Masajes para peregrinos · prueba','Arzúa','Camino Francés',4,25,'Masaje de piernas y pies tras la etapa.',true),
 ('pension',null,'Pensión A Fonte · prueba','O Pedrouzo','Camino Francés',5,40,'Habitaciones sencillas y limpias en el centro.',true),
 ('hotel',null,'Hotel Rúa Vella · prueba','O Pedrouzo','Camino Francés',5,65,'Habitaciones dobles con baño, desayuno incluido.',true),
 ('rural',null,'Casa Rural O Muíño · prueba','O Pedrouzo','Camino Francés',5,60,'Casa de piedra con jardín y cena casera bajo reserva.',true),
 ('ocio','bar','Café-Bar O Cruceiro · prueba','O Pedrouzo','Camino Francés',5,3,'Café, bocadillos y sello para la credencial.',true),
 ('ocio','bodega','Bodega Terra Galega · prueba','O Pedrouzo','Camino Francés',5,8,'Cata de vino gallego con tapa.',true),
 ('ocio','spa','Masajes para peregrinos · prueba','O Pedrouzo','Camino Francés',5,25,'Masaje de piernas y pies tras la etapa.',true),
 ('ocio','museo','Museo do Camiño · prueba','O Pedrouzo','Camino Francés',5,4,'Historia del Camino y de los peregrinos.',true),
 ('rural',null,'Casa Rural O Muíño · prueba','Santiago de Compostela','Camino Francés',6,65,'Casa de piedra con jardín y cena casera bajo reserva.',true),
 ('hostal',null,'Hostal Camiño Real · prueba','Santiago de Compostela','Camino Francés',6,40,'Recepción 24 h y lavandería para peregrinos.',true),
 ('hotel',null,'Hotel Rúa Vella · prueba','Santiago de Compostela','Camino Francés',6,70,'Habitaciones dobles con baño, desayuno incluido.',true),
 ('ocio','tienda','Tienda do Peregrino · prueba','Santiago de Compostela','Camino Francés',6,5,'Mochilas, chubasqueros, tiritas y recuerdos.',true),
 ('ocio','act','Ruta guiada al atardecer · prueba','Santiago de Compostela','Camino Francés',6,12,'Paseo de 90 minutos con guía local.',true),
 ('ocio','bar','Café-Bar O Cruceiro · prueba','Santiago de Compostela','Camino Francés',6,3,'Café, bocadillos y sello para la credencial.',true),
 ('ocio','bodega','Bodega Terra Galega · prueba','Santiago de Compostela','Camino Francés',6,8,'Cata de vino gallego con tapa.',true),
 ('rural',null,'Casa Rural O Muíño · prueba','Tui','Camino Portugués',1,55,'Casa de piedra con jardín y cena casera bajo reserva.',true),
 ('hostal',null,'Hostal Camiño Real · prueba','Tui','Camino Portugués',1,40,'Recepción 24 h y lavandería para peregrinos.',true),
 ('hotel',null,'Hotel Rúa Vella · prueba','Tui','Camino Portugués',1,65,'Habitaciones dobles con baño, desayuno incluido.',true),
 ('ocio','act','Ruta guiada al atardecer · prueba','Tui','Camino Portugués',1,12,'Paseo de 90 minutos con guía local.',true),
 ('ocio','museo','Museo do Camiño · prueba','Tui','Camino Portugués',1,4,'Historia del Camino y de los peregrinos.',true),
 ('ocio','bar','Café-Bar O Cruceiro · prueba','Tui','Camino Portugués',1,3,'Café, bocadillos y sello para la credencial.',true),
 ('ocio','spa','Masajes para peregrinos · prueba','Tui','Camino Portugués',1,25,'Masaje de piernas y pies tras la etapa.',true),
 ('rural',null,'Casa Rural O Muíño · prueba','O Porriño','Camino Portugués',2,60,'Casa de piedra con jardín y cena casera bajo reserva.',true),
 ('hotel',null,'Hotel Rúa Vella · prueba','O Porriño','Camino Portugués',2,75,'Habitaciones dobles con baño, desayuno incluido.',true),
 ('hostal',null,'Hostal Camiño Real · prueba','O Porriño','Camino Portugués',2,45,'Recepción 24 h y lavandería para peregrinos.',true),
 ('ocio','bodega','Bodega Terra Galega · prueba','O Porriño','Camino Portugués',2,8,'Cata de vino gallego con tapa.',true),
 ('ocio','spa','Masajes para peregrinos · prueba','O Porriño','Camino Portugués',2,25,'Masaje de piernas y pies tras la etapa.',true),
 ('ocio','act','Ruta guiada al atardecer · prueba','O Porriño','Camino Portugués',2,12,'Paseo de 90 minutos con guía local.',true),
 ('ocio','museo','Museo do Camiño · prueba','O Porriño','Camino Portugués',2,4,'Historia del Camino y de los peregrinos.',true),
 ('rural',null,'Casa Rural O Muíño · prueba','Redondela','Camino Portugués',3,55,'Casa de piedra con jardín y cena casera bajo reserva.',true),
 ('pension',null,'Pensión A Fonte · prueba','Redondela','Camino Portugués',3,45,'Habitaciones sencillas y limpias en el centro.',true),
 ('hotel',null,'Hotel Rúa Vella · prueba','Redondela','Camino Portugués',3,75,'Habitaciones dobles con baño, desayuno incluido.',true),
 ('ocio','spa','Masajes para peregrinos · prueba','Redondela','Camino Portugués',3,25,'Masaje de piernas y pies tras la etapa.',true),
 ('ocio','bodega','Bodega Terra Galega · prueba','Redondela','Camino Portugués',3,8,'Cata de vino gallego con tapa.',true),
 ('ocio','act','Ruta guiada al atardecer · prueba','Redondela','Camino Portugués',3,12,'Paseo de 90 minutos con guía local.',true),
 ('ocio','tienda','Tienda do Peregrino · prueba','Redondela','Camino Portugués',3,5,'Mochilas, chubasqueros, tiritas y recuerdos.',true),
 ('pension',null,'Pensión A Fonte · prueba','Pontevedra','Camino Portugués',4,40,'Habitaciones sencillas y limpias en el centro.',true),
 ('hotel',null,'Hotel Rúa Vella · prueba','Pontevedra','Camino Portugués',4,70,'Habitaciones dobles con baño, desayuno incluido.',true),
 ('rural',null,'Casa Rural O Muíño · prueba','Pontevedra','Camino Portugués',4,65,'Casa de piedra con jardín y cena casera bajo reserva.',true),
 ('ocio','act','Ruta guiada al atardecer · prueba','Pontevedra','Camino Portugués',4,12,'Paseo de 90 minutos con guía local.',true),
 ('ocio','museo','Museo do Camiño · prueba','Pontevedra','Camino Portugués',4,4,'Historia del Camino y de los peregrinos.',true),
 ('ocio','bodega','Bodega Terra Galega · prueba','Pontevedra','Camino Portugués',4,8,'Cata de vino gallego con tapa.',true),
 ('ocio','spa','Masajes para peregrinos · prueba','Pontevedra','Camino Portugués',4,25,'Masaje de piernas y pies tras la etapa.',true),
 ('rural',null,'Casa Rural O Muíño · prueba','Caldas de Reis','Camino Portugués',5,55,'Casa de piedra con jardín y cena casera bajo reserva.',true),
 ('pension',null,'Pensión A Fonte · prueba','Caldas de Reis','Camino Portugués',5,40,'Habitaciones sencillas y limpias en el centro.',true),
 ('hotel',null,'Hotel Rúa Vella · prueba','Caldas de Reis','Camino Portugués',5,70,'Habitaciones dobles con baño, desayuno incluido.',true),
 ('ocio','act','Ruta guiada al atardecer · prueba','Caldas de Reis','Camino Portugués',5,12,'Paseo de 90 minutos con guía local.',true),
 ('ocio','bodega','Bodega Terra Galega · prueba','Caldas de Reis','Camino Portugués',5,8,'Cata de vino gallego con tapa.',true),
 ('ocio','bar','Café-Bar O Cruceiro · prueba','Caldas de Reis','Camino Portugués',5,3,'Café, bocadillos y sello para la credencial.',true),
 ('ocio','tienda','Tienda do Peregrino · prueba','Caldas de Reis','Camino Portugués',5,5,'Mochilas, chubasqueros, tiritas y recuerdos.',true),
 ('rural',null,'Casa Rural O Muíño · prueba','Padrón','Camino Portugués',6,65,'Casa de piedra con jardín y cena casera bajo reserva.',true),
 ('hostal',null,'Hostal Camiño Real · prueba','Padrón','Camino Portugués',6,50,'Recepción 24 h y lavandería para peregrinos.',true),
 ('pension',null,'Pensión A Fonte · prueba','Padrón','Camino Portugués',6,45,'Habitaciones sencillas y limpias en el centro.',true),
 ('ocio','spa','Masajes para peregrinos · prueba','Padrón','Camino Portugués',6,25,'Masaje de piernas y pies tras la etapa.',true),
 ('ocio','tienda','Tienda do Peregrino · prueba','Padrón','Camino Portugués',6,5,'Mochilas, chubasqueros, tiritas y recuerdos.',true),
 ('ocio','bodega','Bodega Terra Galega · prueba','Padrón','Camino Portugués',6,8,'Cata de vino gallego con tapa.',true),
 ('ocio','museo','Museo do Camiño · prueba','Padrón','Camino Portugués',6,4,'Historia del Camino y de los peregrinos.',true),
 ('hotel',null,'Hotel Rúa Vella · prueba','Santiago de Compostela','Camino Portugués',7,75,'Habitaciones dobles con baño, desayuno incluido.',true),
 ('rural',null,'Casa Rural O Muíño · prueba','Santiago de Compostela','Camino Portugués',7,60,'Casa de piedra con jardín y cena casera bajo reserva.',true),
 ('hostal',null,'Hostal Camiño Real · prueba','Santiago de Compostela','Camino Portugués',7,45,'Recepción 24 h y lavandería para peregrinos.',true),
 ('ocio','bodega','Bodega Terra Galega · prueba','Santiago de Compostela','Camino Portugués',7,8,'Cata de vino gallego con tapa.',true),
 ('ocio','bar','Café-Bar O Cruceiro · prueba','Santiago de Compostela','Camino Portugués',7,3,'Café, bocadillos y sello para la credencial.',true),
 ('ocio','spa','Masajes para peregrinos · prueba','Santiago de Compostela','Camino Portugués',7,25,'Masaje de piernas y pies tras la etapa.',true),
 ('ocio','tienda','Tienda do Peregrino · prueba','Santiago de Compostela','Camino Portugués',7,5,'Mochilas, chubasqueros, tiritas y recuerdos.',true);

insert into public.negocios (kind,category,name,town,camino,stage,price_eur,description,lat,lng,starts_at,ends_at,test) values
 ('camping',null,'Camping O Souto · prueba','Sarria','Camino Francés',1,18,'Parcelas con sombra, duchas calientes y bungalows.',42.793,-7.4239999999999995,null,null,true),
 ('ocio','evento','Concierto de gaitas · prueba','Sarria','Camino Francés',1,null,'Banda de gaitas al aire libre, entrada libre.',42.778,-7.41,(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '4 days 21 hours') at time zone 'Europe/Madrid',(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '5 days 2 hours') at time zone 'Europe/Madrid',true),
 ('caravana',null,'Área de autocaravanas · prueba','Portomarín','Camino Francés',2,8,'Agua, vaciado de grises y electricidad. Máximo 48 h.',42.801,-7.622999999999999,null,null,true),
 ('ocio','disco','Discoteca A Lúa · prueba','Portomarín','Camino Francés',2,8,'Sesiones de DJ los fines de semana.',42.811,-7.611,null,null,true),
 ('camping',null,'Camping O Souto · prueba','Palas de Rei','Camino Francés',3,18,'Parcelas con sombra, duchas calientes y bungalows.',42.885,-7.879,null,null,true),
 ('ocio','evento','Fiesta del pulpo · prueba','Palas de Rei','Camino Francés',3,null,'Pulpo, música tradicional y baile en la plaza.',42.87,-7.865,(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '10 days 21 hours') at time zone 'Europe/Madrid',(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '11 days 2 hours') at time zone 'Europe/Madrid',true),
 ('caravana',null,'Área de autocaravanas · prueba','Arzúa','Camino Francés',4,8,'Agua, vaciado de grises y electricidad. Máximo 48 h.',42.921,-8.17,null,null,true),
 ('ocio','disco','Pub O Faiado · prueba','Arzúa','Camino Francés',4,4,'Música, copas y ambiente peregrino hasta las 2.',42.931,-8.158,null,null,true),
 ('camping',null,'Camping O Souto · prueba','O Pedrouzo','Camino Francés',5,18,'Parcelas con sombra, duchas calientes y bungalows.',42.917,-8.37,null,null,true),
 ('ocio','evento','Verbena popular · prueba','O Pedrouzo','Camino Francés',5,null,'Orquesta y fuegos hasta la madrugada.',42.902,-8.356,(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '16 days 21 hours') at time zone 'Europe/Madrid',(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '17 days 2 hours') at time zone 'Europe/Madrid',true),
 ('caravana',null,'Área de autocaravanas · prueba','Santiago de Compostela','Camino Francés',6,8,'Agua, vaciado de grises y electricidad. Máximo 48 h.',42.8746,-8.5518,null,null,true),
 ('ocio','disco','Discoteca A Lúa · prueba','Santiago de Compostela','Camino Francés',6,8,'Sesiones de DJ los fines de semana.',42.8846,-8.5398,null,null,true),
 ('camping',null,'Camping O Souto · prueba','Tui','Camino Portugués',1,18,'Parcelas con sombra, duchas calientes y bungalows.',42.059,-8.654,null,null,true),
 ('ocio','evento','Concierto de gaitas · prueba','Tui','Camino Portugués',1,null,'Banda de gaitas al aire libre, entrada libre.',42.044,-8.64,(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '4 days 21 hours') at time zone 'Europe/Madrid',(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '5 days 2 hours') at time zone 'Europe/Madrid',true),
 ('caravana',null,'Área de autocaravanas · prueba','O Porriño','Camino Portugués',2,8,'Agua, vaciado de grises y electricidad. Máximo 48 h.',42.155,-8.626999999999999,null,null,true),
 ('ocio','disco','Discoteca A Lúa · prueba','O Porriño','Camino Portugués',2,8,'Sesiones de DJ los fines de semana.',42.165,-8.614999999999998,null,null,true),
 ('camping',null,'Camping O Souto · prueba','Redondela','Camino Portugués',3,18,'Parcelas con sombra, duchas calientes y bungalows.',42.295,-8.619,null,null,true),
 ('ocio','evento','Fiesta del pulpo · prueba','Redondela','Camino Portugués',3,null,'Pulpo, música tradicional y baile en la plaza.',42.28,-8.605,(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '10 days 21 hours') at time zone 'Europe/Madrid',(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '11 days 2 hours') at time zone 'Europe/Madrid',true),
 ('caravana',null,'Área de autocaravanas · prueba','Pontevedra','Camino Portugués',4,8,'Agua, vaciado de grises y electricidad. Máximo 48 h.',42.425,-8.651,null,null,true),
 ('ocio','disco','Pub O Faiado · prueba','Pontevedra','Camino Portugués',4,4,'Música, copas y ambiente peregrino hasta las 2.',42.434999999999995,-8.639,null,null,true),
 ('camping',null,'Camping O Souto · prueba','Caldas de Reis','Camino Portugués',5,18,'Parcelas con sombra, duchas calientes y bungalows.',42.616,-8.652,null,null,true),
 ('ocio','evento','Verbena popular · prueba','Caldas de Reis','Camino Portugués',5,null,'Orquesta y fuegos hasta la madrugada.',42.601,-8.638,(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '16 days 21 hours') at time zone 'Europe/Madrid',(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '17 days 2 hours') at time zone 'Europe/Madrid',true),
 ('caravana',null,'Área de autocaravanas · prueba','Padrón','Camino Portugués',6,8,'Agua, vaciado de grises y electricidad. Máximo 48 h.',42.733,-8.667,null,null,true),
 ('ocio','disco','Discoteca A Lúa · prueba','Padrón','Camino Portugués',6,8,'Sesiones de DJ los fines de semana.',42.742999999999995,-8.655,null,null,true),
 ('camping',null,'Camping O Souto · prueba','Santiago de Compostela','Camino Portugués',7,18,'Parcelas con sombra, duchas calientes y bungalows.',42.8926,-8.5548,null,null,true),
 ('ocio','evento','Concierto de gaitas · prueba','Santiago de Compostela','Camino Portugués',7,null,'Banda de gaitas al aire libre, entrada libre.',42.8776,-8.5408,(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '2 days 21 hours') at time zone 'Europe/Madrid',(date_trunc('day',now() at time zone 'Europe/Madrid')+interval '3 days 2 hours') at time zone 'Europe/Madrid',true);

notify pgrst, 'reload schema';

insert into public.menus (restaurant,town,price_eur,items,test) values
 ('Mesón O Recanto · prueba','Sarria',12,'Caldo gallego · Pulpo á feira · Tarta de Santiago · Pan, vino y agua',true),
 ('Casa de comidas O Forno · prueba','Sarria',11,'Sopa · Merluza a la gallega · Fruta · Pan, vino y agua',true),
 ('Casa de comidas O Forno · prueba','Portomarín',11,'Sopa · Merluza a la gallega · Fruta · Pan, vino y agua',true),
 ('Mesón O Recanto · prueba','Portomarín',12,'Caldo gallego · Pulpo á feira · Tarta de Santiago · Pan, vino y agua',true),
 ('Casa de comidas O Forno · prueba','Palas de Rei',11,'Sopa · Merluza a la gallega · Fruta · Pan, vino y agua',true),
 ('Restaurante A Lareira · prueba','Palas de Rei',13,'Ensalada · Lacón con grelos · Flan casero · Pan, vino y agua',true),
 ('Restaurante A Lareira · prueba','Arzúa',13,'Ensalada · Lacón con grelos · Flan casero · Pan, vino y agua',true),
 ('Casa de comidas O Forno · prueba','Arzúa',11,'Sopa · Merluza a la gallega · Fruta · Pan, vino y agua',true),
 ('Mesón O Recanto · prueba','O Pedrouzo',12,'Caldo gallego · Pulpo á feira · Tarta de Santiago · Pan, vino y agua',true),
 ('Casa de comidas O Forno · prueba','O Pedrouzo',11,'Sopa · Merluza a la gallega · Fruta · Pan, vino y agua',true),
 ('Restaurante A Lareira · prueba','Santiago de Compostela',13,'Ensalada · Lacón con grelos · Flan casero · Pan, vino y agua',true),
 ('Mesón O Recanto · prueba','Santiago de Compostela',12,'Caldo gallego · Pulpo á feira · Tarta de Santiago · Pan, vino y agua',true),
 ('Restaurante A Lareira · prueba','Tui',13,'Ensalada · Lacón con grelos · Flan casero · Pan, vino y agua',true),
 ('Casa de comidas O Forno · prueba','Tui',11,'Sopa · Merluza a la gallega · Fruta · Pan, vino y agua',true),
 ('Mesón O Recanto · prueba','O Porriño',12,'Caldo gallego · Pulpo á feira · Tarta de Santiago · Pan, vino y agua',true),
 ('Restaurante A Lareira · prueba','O Porriño',13,'Ensalada · Lacón con grelos · Flan casero · Pan, vino y agua',true),
 ('Casa de comidas O Forno · prueba','Redondela',11,'Sopa · Merluza a la gallega · Fruta · Pan, vino y agua',true),
 ('Mesón O Recanto · prueba','Redondela',12,'Caldo gallego · Pulpo á feira · Tarta de Santiago · Pan, vino y agua',true),
 ('Mesón O Recanto · prueba','Pontevedra',12,'Caldo gallego · Pulpo á feira · Tarta de Santiago · Pan, vino y agua',true),
 ('Casa de comidas O Forno · prueba','Pontevedra',11,'Sopa · Merluza a la gallega · Fruta · Pan, vino y agua',true),
 ('Mesón O Recanto · prueba','Caldas de Reis',12,'Caldo gallego · Pulpo á feira · Tarta de Santiago · Pan, vino y agua',true),
 ('Restaurante A Lareira · prueba','Caldas de Reis',13,'Ensalada · Lacón con grelos · Flan casero · Pan, vino y agua',true),
 ('Mesón O Recanto · prueba','Padrón',12,'Caldo gallego · Pulpo á feira · Tarta de Santiago · Pan, vino y agua',true),
 ('Casa de comidas O Forno · prueba','Padrón',11,'Sopa · Merluza a la gallega · Fruta · Pan, vino y agua',true),
 ('Casa de comidas O Forno · prueba','Santiago de Compostela',11,'Sopa · Merluza a la gallega · Fruta · Pan, vino y agua',true),
 ('Restaurante A Lareira · prueba','Santiago de Compostela',13,'Ensalada · Lacón con grelos · Flan casero · Pan, vino y agua',true);
