-- XACOBEUS LOVE · PARTE 1 de 2 (SQL 3 + 4). Supabase > SQL Editor > Run. Se puede repetir.
-- XACOBEUS LOVE — Actualización 3 (sexo y preferencia para citas)
-- Pégalo en Supabase → SQL Editor → nuevo fragmento → Run. Se puede repetir sin problema.

alter table public.profiles add column if not exists gender text
  check (gender in ('f','m','x'));
alter table public.profiles add column if not exists seek text default 'a'
  check (seek in ('f','m','a'));

-- Los demás pueden ver el sexo y a quién busca (para filtrar las citas)
grant select (gender, seek) on public.profiles to authenticated;

-- XACOBEUS LOVE — Actualización 4 (mapa, mascotas, regalos, visitas y borrar mensajes)
-- Pégalo en Supabase → SQL Editor → nuevo fragmento → Run. Se puede repetir sin problema.

-- 1) Check-in en los pueblos (cada uno da una mascota)
create table if not exists public.checkins (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  camino     text not null,
  town       text not null,
  mascot     smallint not null check (mascot between 0 and 9),
  created_at timestamptz default now(),
  unique (user_id, camino, town)
);
alter table public.checkins enable row level security;
drop policy if exists p_chk_read on public.checkins;
create policy p_chk_read on public.checkins for select to authenticated using (user_id = auth.uid());
drop policy if exists p_chk_ins on public.checkins;
create policy p_chk_ins on public.checkins for insert to authenticated with check (user_id = auth.uid());
grant select, insert on public.checkins to authenticated;

-- 2) Regalos: dejar una mascota a otro peregrino en un punto del Camino
create table if not exists public.gifts (
  id         uuid primary key default gen_random_uuid(),
  from_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  to_id      uuid not null references auth.users(id) on delete cascade,
  mascot     smallint not null check (mascot between 0 and 9),
  camino     text not null,
  town       text not null,
  picked     boolean not null default false,
  picked_at  timestamptz,
  created_at timestamptz default now(),
  check (from_id <> to_id)
);
create index if not exists idx_gifts_to on public.gifts(to_id);
alter table public.gifts enable row level security;
drop policy if exists p_gift_read on public.gifts;
create policy p_gift_read on public.gifts for select to authenticated
  using (from_id = auth.uid() or to_id = auth.uid());
drop policy if exists p_gift_send on public.gifts;
create policy p_gift_send on public.gifts for insert to authenticated
  with check (from_id = auth.uid() and not public.is_blocked(auth.uid(), to_id));
drop policy if exists p_gift_pick on public.gifts;
create policy p_gift_pick on public.gifts for update to authenticated
  using (to_id = auth.uid()) with check (to_id = auth.uid());
revoke all on public.gifts from authenticated;
grant select, insert on public.gifts to authenticated;
grant update (picked, picked_at) on public.gifts to authenticated;

-- Máximo 20 regalos al día por persona (contra el spam)
create or replace function public.gift_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from gifts where from_id = new.from_id
      and created_at > now() - interval '1 day') >= 20 then
    raise exception 'gift limit';
  end if;
  return new;
end $$;
drop trigger if exists trg_gift_limit on public.gifts;
create trigger trg_gift_limit before insert on public.gifts
  for each row execute function public.gift_limit();

-- 3) Visitas a tu perfil de citas (solo las ves tú)
create table if not exists public.visits (
  viewer_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  viewed_id uuid not null references auth.users(id) on delete cascade,
  day       date not null default current_date,
  at        timestamptz not null default now(),
  primary key (viewer_id, viewed_id, day),
  check (viewer_id <> viewed_id)
);
create index if not exists idx_visits_viewed on public.visits(viewed_id, at desc);
alter table public.visits enable row level security;
drop policy if exists p_vis_ins on public.visits;
create policy p_vis_ins on public.visits for insert to authenticated
  with check (viewer_id = auth.uid() and not public.is_blocked(auth.uid(), viewed_id));
drop policy if exists p_vis_read on public.visits;
create policy p_vis_read on public.visits for select to authenticated
  using (viewed_id = auth.uid() and not public.is_blocked(auth.uid(), viewer_id));
grant select, insert on public.visits to authenticated;

-- 4) Borrar un mensaje enviado (se queda como «Mensaje eliminado» para los dos)
alter table public.messages add column if not exists deleted boolean not null default false;
drop policy if exists p_msg_del on public.messages;
create policy p_msg_del on public.messages for update to authenticated
  using (sender_id = auth.uid()) with check (sender_id = auth.uid());
revoke update on public.messages from authenticated;
grant update (deleted, body) on public.messages to authenticated;

-- 5) Avisos en tiempo real
do $$ begin alter publication supabase_realtime add table public.gifts; exception when others then null; end $$;
