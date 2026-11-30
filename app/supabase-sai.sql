-- XACOBEUS LOVE · SAI: registro de errores de la app (los ves en el panel de moderación › Errores)
-- Pégalo entero en Supabase > SQL Editor > New query > Run. Se puede ejecutar varias veces.
create table if not exists public.app_errors(
  id uuid primary key default gen_random_uuid(),
  user_id uuid default auth.uid(),
  msg text not null check (char_length(msg) <= 500),
  src text check (char_length(src) <= 300),
  line int,
  stack text check (char_length(stack) <= 2000),
  ua text check (char_length(ua) <= 300),
  lang text check (char_length(lang) <= 10),
  tab text check (char_length(tab) <= 20),
  ver text check (char_length(ver) <= 20),
  url text check (char_length(url) <= 200),
  at timestamptz,
  created_at timestamptz not null default now());
create index if not exists app_errors_created on public.app_errors(created_at desc);
alter table public.app_errors enable row level security;
drop policy if exists "errores enviar" on public.app_errors;
create policy "errores enviar" on public.app_errors for insert to anon, authenticated
  with check (user_id is null or user_id = auth.uid());
grant insert on public.app_errors to anon, authenticated;
drop policy if exists "errores admin ver" on public.app_errors;
drop policy if exists "errores admin borrar" on public.app_errors;
do $$ begin
  if to_regprocedure('public.is_admin()') is not null then
    create policy "errores admin ver" on public.app_errors for select to authenticated using (public.is_admin());
    create policy "errores admin borrar" on public.app_errors for delete to authenticated using (public.is_admin());
    grant select, delete on public.app_errors to authenticated;
  end if;
end $$;
-- limpieza: se guardan como mucho 30 días
delete from public.app_errors where created_at < now() - interval '30 days';
