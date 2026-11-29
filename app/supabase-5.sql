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
