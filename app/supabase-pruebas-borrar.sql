-- XACOBEUS LOVE · Borrar TODOS los datos de prueba (cuentas prueba01…prueba50, alojamientos, ocio, albergues y menús de prueba)
-- Borra sus quedadas, mensajes, perfiles y cuentas. Las cuentas reales no se tocan.
do $$
declare v uuid[];
begin
  select array_agg(id) into v from auth.users where email ~ '^prueba[0-9]{2}@xacobeuslove\.com$';
  if v is null then raise notice 'No hay usuarios de prueba'; return; end if;
  delete from public.meetup_messages where sender_id = any(v);
  delete from public.meetup_members where user_id = any(v);
  delete from public.meetups where creator_id = any(v);
  delete from public.profiles where id = any(v);
  delete from auth.users where id = any(v);
  raise notice 'Borrados % usuarios de prueba', array_length(v,1);
end $$;

-- Alojamientos, ocio, albergues y menús de prueba (los reales no se tocan)
do $$ begin
  if to_regclass('public.negocios') is not null then delete from public.negocios where test; end if;
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='albergues' and column_name='test') then delete from public.albergues where test; end if;
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='menus' and column_name='test') then delete from public.menus where test; end if;
end $$;
