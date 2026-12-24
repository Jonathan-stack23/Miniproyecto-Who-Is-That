-- ============================================================================
-- Smash Bros "¿Adivina Quién?" — Esquema para Supabase (PostgreSQL)
-- Reemplaza las colecciones de PocketBase: users, rooms, room_players, game_states
--
-- CÓMO USARLO:
--   1. Entra a https://supabase.com/dashboard y abre tu proyecto.
--   2. Menú lateral -> "SQL Editor" -> New query.
--   3. Pega TODO este archivo y pulsa "Run".
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1) PERFILES  (extiende auth.users con username + estadísticas)
--    Reemplaza los campos extra que la migración 1750000000 añadía a "users".
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
    id         uuid primary key references auth.users(id) on delete cascade,
    username   text unique not null check (char_length(username) between 3 and 20),
    avatar_url text,
    wins       integer not null default 0,
    losses     integer not null default 0,
    games      integer not null default 0,
    created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 2) SALAS
-- ----------------------------------------------------------------------------
create table if not exists public.rooms (
    id         uuid primary key default gen_random_uuid(),
    code       text unique not null check (char_length(code) between 4 and 8),
    name       text not null,
    mode       text not null check (mode in ('1v1', '2v2')),
    password   text,
    host_id    uuid,
    host_name  text,
    category   text not null default 'smash',
    status     text not null default 'waiting'
               check (status in ('waiting', 'playing', 'finished')),
    created_at timestamptz not null default now()
);

-- La categoría (temática del tablero) la define el anfitrión antes de jugar.
-- Si tu tabla "rooms" ya existía antes de esta versión, esta línea la añade:
alter table public.rooms add column if not exists category text not null default 'smash';

-- ----------------------------------------------------------------------------
-- 3) JUGADORES DE CADA SALA
--    - board          : tablero (array JSON de personajes eliminados/marcados)
--    - elim_pending   : personajes marcados por ESTE jugador (modo 2v2)
--    - elim_confirmed : el jugador ya pulsó "CONFIRMAR ELIMINADOS"
-- ----------------------------------------------------------------------------
create table if not exists public.room_players (
    id             uuid primary key default gen_random_uuid(),
    room_id        uuid not null references public.rooms(id) on delete cascade,
    user_id        uuid references auth.users(id) on delete set null,
    username       text,
    slot           integer check (slot between 1 and 4),
    team           text,
    is_host        boolean not null default false,
    secret         text,
    board          jsonb not null default '[]'::jsonb,
    elim_pending   jsonb not null default '[]'::jsonb,
    elim_confirmed boolean not null default false,
    created_at     timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 4) ESTADO DE LA PARTIDA POR SALA
-- ----------------------------------------------------------------------------
create table if not exists public.game_states (
    id             uuid primary key default gen_random_uuid(),
    room_id        uuid not null references public.rooms(id) on delete cascade,
    current_player integer,
    round          integer not null default 1,
    phase          text,
    winner_slot    integer,
    created_at     timestamptz not null default now()
);

-- Índices para las consultas y los filtros en tiempo real
create index if not exists idx_room_players_room on public.room_players (room_id);
create index if not exists idx_room_players_user on public.room_players (user_id);
create index if not exists idx_game_states_room   on public.game_states  (room_id);

-- ============================================================================
-- SEGURIDAD (RLS):  misma regla que PocketBase -> "solo usuarios autenticados"
-- ============================================================================
alter table public.profiles      enable row level security;
alter table public.rooms         enable row level security;
alter table public.room_players  enable row level security;
alter table public.game_states   enable row level security;

-- Perfiles: lectura para autenticados; escritura solo del propio perfil
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles
    for select to authenticated using (true);

drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own on public.profiles
    for insert to authenticated with check (auth.uid() = id);

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
    for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Salas / jugadores / estados: cualquier usuario autenticado (regla del juego)
drop policy if exists rooms_all on public.rooms;
create policy rooms_all on public.rooms
    for all to authenticated using (true) with check (true);

drop policy if exists room_players_all on public.room_players;
create policy room_players_all on public.room_players
    for all to authenticated using (true) with check (true);

drop policy if exists game_states_all on public.game_states;
create policy game_states_all on public.game_states
    for all to authenticated using (true) with check (true);

-- ============================================================================
-- REALTIME: añade las tablas a la publicación en tiempo real
-- ============================================================================
alter publication supabase_realtime add table public.rooms;
alter publication supabase_realtime add table public.room_players;
alter publication supabase_realtime add table public.game_states;

-- ============================================================================
-- ALTA AUTOMÁTICA DE PERFIL
-- Al registrarse crea la fila en "profiles" con el username enviado en
-- options.data.username (metadata del usuario).
-- ============================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
    insert into public.profiles (id, username)
    values (
        new.id,
        coalesce(nullif(new.raw_user_meta_data->>'username', ''),
                 split_part(new.email, '@', 1))
    )
    on conflict (id) do nothing;
    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute function public.handle_new_user();

-- ============================================================================
-- INICIO DE SESIÓN: solo email (Supabase Auth gestiona las contraseñas).
-- El "username" se usa únicamente como nombre a mostrar en el juego.
-- ============================================================================
