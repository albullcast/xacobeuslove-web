-- XACOBEUS LOVE — Actualización 3 (sexo y preferencia para citas)
-- Pégalo en Supabase → SQL Editor → nuevo fragmento → Run. Se puede repetir sin problema.

alter table public.profiles add column if not exists gender text
  check (gender in ('f','m','x'));
alter table public.profiles add column if not exists seek text default 'a'
  check (seek in ('f','m','a'));

-- Los demás pueden ver el sexo y a quién busca (para filtrar las citas)
grant select (gender, seek) on public.profiles to authenticated;
