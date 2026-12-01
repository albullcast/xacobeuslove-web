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
