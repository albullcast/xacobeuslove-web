-- XACOBEUS LOVE · Camino Alerta: avisos de peligros y cortes en el Camino
-- Ejecutar una vez en Supabase › SQL Editor › Run (se puede repetir sin problema).

create table if not exists public.alerts(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  kind text not null check (kind in ('animal','power','tree','path','weather','suspicious','fight','accident','other')),
  note text check (char_length(note) <= 280),
  camino text not null,
  stage int,
  town text,
  lat double precision,
  lng double precision,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '12 hours',
  still int not null default 0,
  gone int not null default 0,
  constraint alerts_expiry check (expires_at <= created_at + interval '4 days'));
create index if not exists alerts_live on public.alerts(camino, expires_at);

create table if not exists public.alert_votes(
  alert_id uuid not null references public.alerts on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  still boolean not null,
  created_at timestamptz not null default now(),
  primary key (alert_id, user_id));

alter table public.alerts enable row level security;
alter table public.alert_votes enable row level security;

-- Ver: avisos vigentes que no hayan sido desmentidos por varias personas
drop policy if exists "alerts ver" on public.alerts;
create policy "alerts ver" on public.alerts for select to authenticated using (expires_at > now() and gone < 3 + still);
-- Crear: a tu nombre y como mucho 6 avisos por hora
drop policy if exists "alerts crear" on public.alerts;
create policy "alerts crear" on public.alerts for insert to authenticated with check (user_id = auth.uid() and still = 0 and gone = 0
  and (select count(*) from public.alerts a where a.user_id = auth.uid() and a.created_at > now() - interval '1 hour') < 6);
-- Borrar: solo los tuyos
drop policy if exists "alerts borrar" on public.alerts;
create policy "alerts borrar" on public.alerts for delete to authenticated using (user_id = auth.uid());
grant select, insert, delete on public.alerts to authenticated;

-- Confirmar «sigue ahí» o «ya no está» (una vez por persona; se puede cambiar)
create or replace function public.vote_alert(p_id uuid, p_still boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return; end if;
  if exists (select 1 from public.alerts where id = p_id and user_id = auth.uid()) then return; end if;
  insert into public.alert_votes(alert_id, user_id, still) values (p_id, auth.uid(), p_still)
    on conflict (alert_id, user_id) do update set still = excluded.still, created_at = now();
  update public.alerts a set
    still = (select count(*) from public.alert_votes v where v.alert_id = a.id and v.still),
    gone  = (select count(*) from public.alert_votes v where v.alert_id = a.id and not v.still),
    expires_at = case when p_still then least(greatest(a.expires_at, now() + interval '6 hours'), a.created_at + interval '4 days') else a.expires_at end
  where a.id = p_id;
end $$;
revoke all on function public.vote_alert(uuid, boolean) from public;
grant execute on function public.vote_alert(uuid, boolean) to authenticated;

-- Avisos en tiempo real
do $$ begin
  alter publication supabase_realtime add table public.alerts;
exception when others then null; end $$;

notify pgrst, 'reload schema';
