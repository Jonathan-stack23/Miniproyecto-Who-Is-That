-- ============================================================================
-- FOTO DE PERFIL (avatar) — ejecuta este archivo UNA vez en Supabase
-- ----------------------------------------------------------------------------
-- CÓMO USARLO:
--   1. Entra a https://supabase.com/dashboard y abre tu proyecto.
--   2. Menú lateral -> "SQL Editor" -> New query.
--   3. Pega TODO este archivo y pulsa "Run".
--
-- Este script:
--   - Añade la columna "avatar_url" a "profiles".
--   - Crea un bucket público llamado "avatars" en Storage.
--   - Permite que cada usuario suba/edite/borre SOLO su propia carpeta.
-- ============================================================================

-- 1) Columna que guarda el avatar.
--    Puede ser una URL (foto subida a Storage) o "preset:N" (avatar predefinido).
alter table public.profiles add column if not exists avatar_url text;

-- 2) Bucket público de avatares.
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

-- 3) Políticas de Storage (cada usuario trabaja dentro de la carpeta con su id).
drop policy if exists avatars_read on storage.objects;
create policy avatars_read on storage.objects
    for select using (bucket_id = 'avatars');

drop policy if exists avatars_insert on storage.objects;
create policy avatars_insert on storage.objects
    for insert to authenticated
    with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists avatars_update on storage.objects;
create policy avatars_update on storage.objects
    for update to authenticated
    using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists avatars_delete on storage.objects;
create policy avatars_delete on storage.objects
    for delete to authenticated
    using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
