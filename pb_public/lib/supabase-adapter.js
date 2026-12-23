// =============================================================================
// ADAPTADOR DE SUPABASE  (reemplaza a PocketBase)
// -----------------------------------------------------------------------------
// El juego (index.js) fue escrito para el SDK de PocketBase y usa cosas como:
//     pb.collection('rooms').getFullList({ filter: `code="${code}"`, sort: '-@rowid' })
//     pb.authStore.record / pb.authStore.isValid / pb.authStore.clear()
//     pb.collection('rooms').subscribe('*', cb, { filter: `id="${id}"` })
//
// En vez de reescribir las 1600 líneas del juego, aquí creamos una clase
// "PocketBase" de mentira que por dentro usa Supabase (PostgreSQL + Auth +
// Realtime). Traduce automáticamente:
//   - los nombres de campos  (room_id  <->  room, is_host <-> isHost, etc.)
//   - los filtros tipo PocketBase  (room="X")  a  PostgREST  (room_id=eq.X)
//   - los eventos en tiempo real al formato que espera el juego
//     ({ action: 'create'|'update'|'delete', record: {...} })
//
// Configuración: pega aquí la URL y la "Publishable key" de tu proyecto.
// =============================================================================

(function () {
    'use strict';

    // -------------------------------------------------------------------------
    // 1) CONFIGURACIÓN DEL PROYECTO SUPABASE
    // -------------------------------------------------------------------------
    const SUPABASE_URL = 'https://uddmkrkzavaslzkehajf.supabase.co';
    const SUPABASE_KEY = 'sb_publishable_sDjtasB4KroMOdNRtFqZ-A_PUTAtE-p';

    if (!window.supabase || !window.supabase.createClient) {
        console.error('[adapter] No se cargó la librería de Supabase (revisa la conexión al CDN).');
        return;
    }

    // Cliente único de Supabase para toda la app.
    const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

    // -------------------------------------------------------------------------
    // 2) TRADUCCIÓN DE NOMBRES DE CAMPOS
    //    Postgres usa snake_case; el juego usa los nombres de PocketBase.
    //    (solo hay que listar los que CAMBIAN de nombre)
    // -------------------------------------------------------------------------
    const COLUMNS = {
        rooms: {
            host_id: 'hostId',
            host_name: 'hostName',
        },
        room_players: {
            room_id: 'room',
            user_id: 'user',
            is_host: 'isHost',
            elim_pending: 'elimPending',
            elim_confirmed: 'elimConfirmed',
        },
        game_states: {
            room_id: 'room',
            current_player: 'currentPlayer',
            winner_slot: 'winnerSlot',
        },
        profiles: {},
    };

    // De fila de la base de datos -> objeto que entiende el juego
    function toApp(table, row) {
        if (!row) return row;
        const map = COLUMNS[table] || {};
        const out = {};
        for (const k in row) out[map[k] || k] = row[k];
        return out;
    }

    // Del objeto que manda el juego -> fila de la base de datos
    function toDb(table, obj) {
        const map = COLUMNS[table] || {};
        const reverse = {};
        for (const dbKey in map) reverse[map[dbKey]] = dbKey;
        const out = {};
        for (const k in obj) out[reverse[k] || k] = obj[k];
        return out;
    }

    function reverseMapOf(table) {
        const map = COLUMNS[table] || {};
        const reverse = {};
        for (const dbKey in map) reverse[map[dbKey]] = dbKey;
        return reverse;
    }

    // -------------------------------------------------------------------------
    // 3) FILTROS
    //    El juego solo usa filtros de igualdad: `campo="valor"`.
    // -------------------------------------------------------------------------
    function parseFilter(table, filter) {
        const out = [];
        if (!filter) return out;
        filter.split('&&').forEach((part) => {
            const m = String(part).trim().match(/^([A-Za-z_@]+)\s*=\s*"([^"]*)"$/);
            if (m) out.push({ field: m[1], value: m[2] });
        });
        return out;
    }

    // Aplica los filtros a una consulta de Supabase (.eq)
    function applyFilter(table, query, filter) {
        parseFilter(table, filter).forEach(({ field, value }) => {
            query = query.eq(reverseMapOf(table)[field] || field, value);
        });
        return query;
    }

    // Filtro para Realtime (solo admite un campo):  room="X"  ->  room_id=eq.X
    function realtimeFilter(table, filter) {
        const parts = parseFilter(table, filter);
        if (!parts.length) return null;
        const { field, value } = parts[0];
        return `${reverseMapOf(table)[field] || field}=eq.${value}`;
    }

    // Orden: 'slot' -> slot asc ; '-@rowid' -> por fecha de creación desc
    function applySort(table, query, sort) {
        if (!sort) return query;
        const desc = sort.startsWith('-');
        const field = desc ? sort.slice(1) : sort;
        if (field === '@rowid') return query.order('created_at', { ascending: !desc });
        return query.order(reverseMapOf(table)[field] || field, { ascending: !desc });
    }

    // -------------------------------------------------------------------------
    // 4) ESTADO DE AUTENTICACIÓN (equivale a pb.authStore)
    // -------------------------------------------------------------------------
    let authRecord = null;   // { id, username, email, wins, losses, games }
    let authToken = null;    // access_token de la sesión

    // Trae el perfil (estadísticas) del usuario logueado y arma el "record".
    async function loadProfileRecord(user) {
        if (!user) { authRecord = null; return; }
        let { data: prof } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
        if (!prof) {
            // Por si el trigger no lo creó todavía, lo creamos nosotros.
            const username = (user.user_metadata && user.user_metadata.username)
                || (user.email || 'jugador').split('@')[0];
            await sb.from('profiles').upsert({ id: user.id, username });
            prof = { id: user.id, username, wins: 0, losses: 0, games: 0 };
        }
        authRecord = toApp('profiles', prof);
        authRecord.email = user.email;
    }

    const authStore = {
        get record() { return authRecord; },
        get token() { return authToken; },
        get isValid() { return !!(authToken && authRecord); },
        clear() {
            authRecord = null;
            authToken = null;
            sb.auth.signOut().catch(() => { });
        },
        save(_token, record) {
            if (record) authRecord = record;
        },
    };

    // -------------------------------------------------------------------------
    // 5) AUTENTICACIÓN (registro / login / refresco de sesión)
    // -------------------------------------------------------------------------

    // Registro: pb.collection('users').create({ username, email, password, ... })
    async function signUpUser(data) {
        const { data: res, error } = await sb.auth.signUp({
            email: data.email,
            password: data.password,
            options: { data: { username: data.username } },
        });
        if (error) {
            const err = new Error(error.message);
            err.response = { data: {}, message: error.message };
            const m = (error.message || '').toLowerCase();
            if (m.includes('already registered') || m.includes('already exists')) {
                err.response.data.email = error.message;
            } else if (m.includes('database error') || m.includes('username') || m.includes('unique')) {
                err.response.data.username = error.message;
            }
            throw err;
        }
        return { id: res.user && res.user.id, username: data.username, wins: 0, losses: 0, games: 0 };
    }

    // Login: pb.collection('users').authWithPassword(email, password)
    async function authWithPassword(email, password) {
        const { data, error } = await sb.auth.signInWithPassword({ email, password });
        if (error) {
            const err = new Error(error.message);
            err.response = { data: {}, message: error.message };
            throw err;
        }
        authToken = data.session.access_token;
        sb.realtime.setAuth(authToken);
        await loadProfileRecord(data.user);
        return { token: authToken, record: authRecord };
    }

    // Refrescar sesión: pb.collection('users').authRefresh()
    async function authRefresh() {
        const { data } = await sb.auth.getSession();
        const session = data && data.session;
        if (!session) { authRecord = null; throw new Error('Sin sesión'); }
        authToken = session.access_token;
        sb.realtime.setAuth(authToken);
        const { data: u } = await sb.auth.getUser();
        await loadProfileRecord(u && u.user);
        return { token: authToken, record: authRecord };
    }

    // Guardar estadísticas: pb.collection('users').update(id, { wins, losses, games })
    async function updateUserStats(id, stats) {
        const { data, error } = await sb.from('profiles')
            .upsert({ id, wins: stats.wins, losses: stats.losses, games: stats.games })
            .select()
            .single();
        if (error) throw error;
        authRecord = Object.assign({}, authRecord, toApp('profiles', data));
        return authRecord;
    }

    // -------------------------------------------------------------------------
    // 6) TIEMPO REAL (equivale a pb.collection(x).subscribe)
    // -------------------------------------------------------------------------
    function subscribe(table, cb, opts) {
        const channelName = table + '-' + Math.random().toString(36).slice(2);
        const config = { event: '*', schema: 'public', table };
        const filter = realtimeFilter(table, opts && opts.filter);
        if (filter) config.filter = filter;

        const channel = sb.channel(channelName)
            .on('postgres_changes', config, (payload) => {
                const action = payload.eventType === 'INSERT' ? 'create'
                    : payload.eventType === 'DELETE' ? 'delete'
                        : 'update';
                const row = action === 'delete' ? payload.old : payload.new;
                cb({ action, record: toApp(table, row) });
            })
            .subscribe();

        // Devuelve la función para cancelar la suscripción (igual que PocketBase).
        return function unsubscribe() {
            try { sb.removeChannel(channel); } catch (e) { }
        };
    }

    // -------------------------------------------------------------------------
    // 7) FACHADA "collection" (getFullList, getOne, create, update, delete...)
    // -------------------------------------------------------------------------
    function collection(name) {
        const table = name === 'users' ? 'profiles' : name;

        return {
            async getFullList(options) {
                let query = sb.from(table).select('*');
                if (options) {
                    query = applyFilter(table, query, options.filter);
                    query = applySort(table, query, options.sort);
                }
                const { data, error } = await query;
                if (error) throw error;
                return (data || []).map((r) => toApp(table, r));
            },

            async getFirstListItem(filter) {
                let query = applyFilter(table, sb.from(table).select('*'), filter);
                const { data, error } = await query.limit(1).maybeSingle();
                if (error) throw error;
                if (!data) throw new Error('No se encontró ningún registro');
                return toApp(table, data);
            },

            async getOne(id) {
                const { data, error } = await sb.from(table).select('*').eq('id', id).single();
                if (error) throw error;
                return toApp(table, data);
            },

            async create(data) {
                if (name === 'users') return signUpUser(data);
                const { data: row, error } = await sb.from(table)
                    .insert(toDb(table, data)).select().single();
                if (error) throw error;
                return toApp(table, row);
            },

            async update(id, data) {
                if (name === 'users') return updateUserStats(id, data);
                const { data: row, error } = await sb.from(table)
                    .update(toDb(table, data)).eq('id', id).select().single();
                if (error) throw error;
                return toApp(table, row);
            },

            async delete(id) {
                const { error } = await sb.from(table).delete().eq('id', id);
                if (error) throw error;
                return true;
            },

            authWithPassword,
            authRefresh,

            subscribe(topic, cb, opts) {
                return subscribe(table, cb, opts);
            },
        };
    }

    // -------------------------------------------------------------------------
    // 8) CLASE PocketBase (misma firma que la original)
    // -------------------------------------------------------------------------
    class PocketBase {
        constructor(_url) {
            this.authStore = authStore;
            // Promesa que el juego espera antes de comprobar la sesión guardada.
            this.ready = initSession();
        }
        collection(name) {
            return collection(name);
        }
    }

    // Recupera una sesión previa (si el usuario ya había iniciado sesión).
    async function initSession() {
        try {
            const { data } = await sb.auth.getSession();
            const session = data && data.session;
            if (session) {
                authToken = session.access_token;
                sb.realtime.setAuth(authToken);
                const { data: u } = await sb.auth.getUser();
                await loadProfileRecord(u && u.user);
            }
            // Mantiene el token al día cuando Supabase lo renueva o al cerrar sesión.
            sb.auth.onAuthStateChange((_event, s) => {
                if (s) { authToken = s.access_token; sb.realtime.setAuth(authToken); }
                else { authToken = null; }
            });
        } catch (e) {
            console.warn('[adapter] No se pudo recuperar la sesión:', e);
        }
    }

    window.PocketBase = PocketBase;
    window.__sb = sb; // útil para depurar en la consola del navegador
})();
