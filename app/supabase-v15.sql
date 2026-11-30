-- XACOBEUS LOVE · v15: credencial con sellos, vídeo de perfil y avisos de quedadas y alertas
-- Pégalo entero en Supabase > SQL Editor > New query > Run. Se puede ejecutar varias veces.

-- 1) Sellos de la credencial (cada peregrino solo ve y escribe los suyos)
create table if not exists public.sellos(
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  ref text not null check (char_length(ref) <= 80),
  name text check (char_length(name) <= 120),
  town text check (char_length(town) <= 80),
  kind text check (char_length(kind) <= 20),
  at timestamptz not null default now(),
  primary key (user_id, ref));
alter table public.sellos enable row level security;
drop policy if exists "sellos propios" on public.sellos;
create policy "sellos propios" on public.sellos for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, delete on public.sellos to authenticated;

-- 2) Vídeo de perfil (solo vídeos subidos a la app, máx. 20 MB)
alter table public.profiles add column if not exists video text;
alter table public.profiles drop constraint if exists profiles_video_ok;
alter table public.profiles add constraint profiles_video_ok check (video is null or video like 'https://bvvtizzwafehrcmergrw.supabase.co/storage/v1/object/public/videos/%');
grant select (video), update (video) on public.profiles to authenticated;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('videos', 'videos', true, 20971520, array['video/mp4','video/webm','video/quicktime'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "xl videos ver" on storage.objects;
drop policy if exists "xl videos subir" on storage.objects;
drop policy if exists "xl videos borrar" on storage.objects;
create policy "xl videos ver" on storage.objects for select to authenticated using (bucket_id = 'videos');
create policy "xl videos subir" on storage.objects for insert to authenticated with check (bucket_id = 'videos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "xl videos borrar" on storage.objects for delete to authenticated using (bucket_id = 'videos' and (storage.foldername(name))[1] = auth.uid()::text);

-- 3) Avisos al móvil también para quedadas nuevas y alertas del Camino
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
drop trigger if exists push_meetups on public.meetups;
create trigger push_meetups after insert on public.meetups for each row execute function public.notify_push();
do $$ begin
  if to_regclass('public.alerts') is not null then
    drop trigger if exists push_alerts on public.alerts;
    create trigger push_alerts after insert on public.alerts for each row execute function public.notify_push();
  end if;
end $$;
