-- XACOBEUS LOVE · Tienda oficial: el peregrino encarga recuerdos desde la app y se los llevas a su hotel en Santiago.
-- Se paga al entregar. Se puede ejecutar varias veces.

-- productos (los precios y lo que está a la venta los cambias tú desde el panel)
create table if not exists public.tienda_productos(
  code text primary key,
  name text not null,
  price_eur numeric(6,2),
  sizes text[],            -- tallas, si las tiene
  colors text[],           -- colores, si los tiene
  active boolean not null default true,
  sort int not null default 0);
alter table public.tienda_productos enable row level security;
drop policy if exists "productos ver" on public.tienda_productos;
create policy "productos ver" on public.tienda_productos for select to anon, authenticated using (true);
drop policy if exists "productos admin" on public.tienda_productos;
create policy "productos admin" on public.tienda_productos for all to authenticated using (public.is_admin()) with check (public.is_admin());
alter table public.tienda_productos add column if not exists colors text[];
grant select on public.tienda_productos to anon, authenticated;
grant insert, update, delete on public.tienda_productos to authenticated;
insert into public.tienda_productos(code,name,price_eur,sizes,colors,active,sort) values
  ('camiseta','Camiseta XACOBEUS LOVE',null,array['S','M','L','XL','XXL'],array['azul','negro','rojo','verde','amarillo','marino','morado','naranja'],true,1),
  ('vieira','Vieira pintada azul y verde para colgar',null,null,null,true,2),
  ('mascota','Mascota de madera',null,null,null,false,3)
on conflict (code) do nothing;
update public.tienda_productos set colors = array['azul','negro','rojo','verde','amarillo','marino','morado','naranja'] where code='camiseta' and colors is null;

-- pedidos
create table if not exists public.tienda_pedidos(
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  items jsonb not null,               -- [{code,name,qty,size}]
  name text not null check (char_length(name) between 1 and 80),
  contact text not null check (char_length(contact) between 3 and 80),
  hotel text not null check (char_length(hotel) between 2 and 120),
  arrival date not null,
  note text check (note is null or char_length(note) <= 300),
  status text not null default 'nuevo' check (status in ('nuevo','preparado','entregado','cancelado')),
  created_at timestamptz not null default now());
alter table public.tienda_pedidos enable row level security;
drop policy if exists "pedidos crear" on public.tienda_pedidos;
create policy "pedidos crear" on public.tienda_pedidos for insert to authenticated
  with check (user_id = auth.uid() and status = 'nuevo' and jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 20
    and (select count(*) from public.tienda_pedidos p where p.user_id = auth.uid() and p.created_at > now() - interval '1 day') < 5);
drop policy if exists "pedidos ver" on public.tienda_pedidos;
create policy "pedidos ver" on public.tienda_pedidos for select to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists "pedidos cancelar" on public.tienda_pedidos;
create policy "pedidos cancelar" on public.tienda_pedidos for update to authenticated
  using (user_id = auth.uid() and status = 'nuevo') with check (user_id = auth.uid() and status = 'cancelado');
drop policy if exists "pedidos admin" on public.tienda_pedidos;
create policy "pedidos admin" on public.tienda_pedidos for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "pedidos admin borrar" on public.tienda_pedidos;
create policy "pedidos admin borrar" on public.tienda_pedidos for delete to authenticated using (public.is_admin());
grant select, insert on public.tienda_pedidos to authenticated;
grant update (status) on public.tienda_pedidos to authenticated;
grant delete on public.tienda_pedidos to authenticated;

-- cualquier negocio afiliado (albergue, alojamiento, bar, punto de encuentro…) puede ser punto de venta oficial
alter table public.negocios add column if not exists punto_venta boolean not null default false;
update public.negocios set punto_venta = true where test and kind = 'ocio' and category = 'bar' and town in ('Sarria','Tui','Santiago de Compostela');

-- aviso al móvil del administrador con cada encargo nuevo
do $$ begin
  if to_regprocedure('public.notify_push()') is not null then
    drop trigger if exists push_tienda_pedidos on public.tienda_pedidos;
    create trigger push_tienda_pedidos after insert on public.tienda_pedidos for each row execute function public.notify_push();
  end if;
end $$;
