-- XACOBEUS LOVE · Borrar TODOS los usuarios de prueba (prueba01…prueba50@xacobeuslove.com)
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
