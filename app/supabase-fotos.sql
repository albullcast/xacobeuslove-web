-- XACOBEUS LOVE · Fotos privadas y fotos de una vista en el chat
-- Ejecutar una vez en Supabase › SQL Editor › Run (se puede repetir sin problema).

-- 1) Tipo de foto y momento en que se abrió (para «ver una vez»)
alter table public.messages add column if not exists img_kind text not null default 'normal';
alter table public.messages drop constraint if exists messages_img_kind;
alter table public.messages add constraint messages_img_kind check (img_kind in ('normal','private','once'));
alter table public.messages add column if not exists viewed_at timestamptz;

-- 2) Abrir una foto de una vista: solo el destinatario, solo una vez
create or replace function public.open_once(p_msg text) returns text
language plpgsql security definer set search_path = public as $$
declare r record;
begin
  select m.id, m.image, m.sender_id, m.viewed_at, m.img_kind, mt.user_a, mt.user_b into r
    from public.messages m join public.matches mt on mt.id = m.match_id
   where m.id::text = p_msg;
  if not found or r.img_kind <> 'once' or r.image is null then return null; end if;
  if auth.uid() is null or auth.uid() not in (r.user_a, r.user_b) or auth.uid() = r.sender_id then return null; end if;
  if r.viewed_at is not null then return null; end if;
  update public.messages set viewed_at = now() where id = r.id;
  return r.image;
end $$;
revoke all on function public.open_once(text) from public;
grant execute on function public.open_once(text) to authenticated;

-- 3) Permitir borrar la foto del almacenamiento a los dos de la conversación (se borra tras verla)
drop policy if exists "xl chat borrar" on storage.objects;
create policy "xl chat borrar" on storage.objects for delete to authenticated using (bucket_id = 'chat'
  and exists (select 1 from public.matches m where m.id::text = (storage.foldername(name))[1] and auth.uid() in (m.user_a, m.user_b)));
