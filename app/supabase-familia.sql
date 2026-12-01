-- XACOBEUS LOVE · modo familia: perfiles de familia (a pie o en bici, sin citas +18) y modo invisible. Se puede ejecutar varias veces.
alter table public.profiles add column if not exists family boolean not null default false;
alter table public.profiles add column if not exists invisible boolean not null default false;
grant select (family, invisible), update (family, invisible) on public.profiles to authenticated;
-- invisible: solo te ven tú, las personas con las que ya coincidiste, tus compañeros de quedada y los administradores
create table if not exists public.admins(user_id uuid primary key references auth.users(id) on delete cascade, created_at timestamptz default now());
alter table public.admins enable row level security;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;
grant execute on function public.is_admin() to authenticated;
create or replace function public.can_see_hidden(p uuid) returns boolean language sql stable security definer set search_path = public as $$
  select p = auth.uid()
    or exists (select 1 from matches m where (m.user_a = auth.uid() and m.user_b = p) or (m.user_b = auth.uid() and m.user_a = p))
    or exists (select 1 from meetup_members a join meetup_members b on b.meetup_id = a.meetup_id where a.user_id = auth.uid() and b.user_id = p)
    or exists (select 1 from admins where user_id = auth.uid());
$$;
revoke all on function public.can_see_hidden(uuid) from public, anon;
grant execute on function public.can_see_hidden(uuid) to authenticated;
drop policy if exists profiles_invisible on public.profiles;
create policy profiles_invisible on public.profiles as restrictive for select to anon, authenticated
  using (not invisible or (auth.uid() is not null and public.can_see_hidden(id)));
-- en modo familia no hay citas +18
create or replace function public.family_no_date() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.family then new.modes := array_remove(new.modes, 'date'); end if;
  return new;
end $$;
drop trigger if exists family_no_date on public.profiles;
create trigger family_no_date before insert or update on public.profiles for each row execute function public.family_no_date();
select 'XACOBEUS LOVE: modo familia activado ✓' as resultado;
