-- XACOBEUS LOVE · modo bici: perfil a pie / en bici, quedadas para rodar, servicios para bici y avisos de bici. Se puede ejecutar varias veces.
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
select 'XACOBEUS LOVE: modo bici activado ✓' as resultado;
