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
  if new.verified is distinct from old.verified and coalesce(nullif(current_setting('request.jwt.claims', true),'')::json->>'role','') in ('authenticated','anon') then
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
