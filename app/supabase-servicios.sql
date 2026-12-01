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
