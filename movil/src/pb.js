// =============================================================================
// CAPA DE DATOS PARA REACT NATIVE  (equivalente a lib/supabase-adapter.js)
// -----------------------------------------------------------------------------
// El juego fue escrito para la API de PocketBase. Aquí reproducimos esa misma
// API (`pb.collection('rooms').getFullList(...)`, `pb.authStore.record`, etc.)
// pero por dentro usando el cliente de Supabase que ya vive en ./supabase.js.
//
// Traduce automáticamente:
//   - nombres de campos      room_id <-> room, is_host <-> isHost, ...
//   - filtros tipo PocketBase   room="X"  ->  PostgREST  room_id=eq.X
//   - eventos en tiempo real al formato { action: 'create'|'update'|'delete', record }
// =============================================================================
import { supabase as sb } from './supabase';

// Solo hay que listar las columnas que CAMBIAN de nombre (snake_case -> camelCase)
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

function toApp(table, row) {
    if (!row) return row;
    const map = COLUMNS[table] || {};
    const out = {};
    for (const k in row) out[map[k] || k] = row[k];
    return out;
}

function reverseMapOf(table) {
    const map = COLUMNS[table] || {};
    const reverse = {};
    for (const dbKey in map) reverse[map[dbKey]] = dbKey;
    return reverse;
}

function toDb(table, obj) {
    const reverse = reverseMapOf(table);
    const out = {};
    for (const k in obj) out[reverse[k] || k] = obj[k];
    return out;
}

// ---------------------------------------------------------------------------
// FILTROS: el juego solo usa filtros de igualdad: campo="valor"
// ---------------------------------------------------------------------------
function parseFilter(filter) {
    const out = [];
    if (!filter) return out;
    String(filter).split('&&').forEach((part) => {
        const m = part.trim().match(/^([A-Za-z_@]+)\s*=\s*"([^"]*)"$/);
        if (m) out.push({ field: m[1], value: m[2] });
    });
    return out;
}

function applyFilter(table, query, filter) {
    parseFilter(filter).forEach(({ field, value }) => {
        query = query.eq(reverseMapOf(table)[field] || field, value);
    });
    return query;
}

function realtimeFilter(table, filter) {
    const parts = parseFilter(filter);
    if (!parts.length) return null;
    const { field, value } = parts[0];
    return `${reverseMapOf(table)[field] || field}=eq.${value}`;
}

function applySort(table, query, sort) {
    if (!sort) return query;
    const desc = sort.startsWith('-');
    const field = desc ? sort.slice(1) : sort;
    if (field === '@rowid') return query.order('created_at', { ascending: !desc });
    return query.order(reverseMapOf(table)[field] || field, { ascending: !desc });
}

// ---------------------------------------------------------------------------
// ESTADO DE AUTENTICACIÓN (equivale a pb.authStore)
// ---------------------------------------------------------------------------
let authRecord = null;
let authToken = null;

async function loadProfileRecord(user) {
    if (!user) { authRecord = null; return; }
    let { data: prof } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
    if (!prof) {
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

// ---------------------------------------------------------------------------
// AUTENTICACIÓN
// ---------------------------------------------------------------------------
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

async function updateUserStats(id, stats) {
    // Usamos UPDATE (no upsert) porque "profiles.username" es NOT NULL y el
    // upsert intentaría INSERT y fallaría. El perfil ya existe tras el login.
    const { data, error } = await sb.from('profiles')
        .update({ wins: stats.wins, losses: stats.losses, games: stats.games })
        .eq('id', id)
        .select()
        .maybeSingle();
    if (error) throw error;
    if (!data) {
        // Respaldo: si por alguna razón no existiera el perfil, lo creamos.
        const username = (authRecord && authRecord.username) || 'jugador';
        const { data: created, error: e2 } = await sb.from('profiles')
            .upsert({ id, username, wins: stats.wins, losses: stats.losses, games: stats.games })
            .select()
            .single();
        if (e2) throw e2;
        authRecord = Object.assign({}, authRecord, toApp('profiles', created));
        return authRecord;
    }
    authRecord = Object.assign({}, authRecord, toApp('profiles', data));
    return authRecord;
}

// ---------------------------------------------------------------------------
// TIEMPO REAL
// ---------------------------------------------------------------------------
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

    return function unsubscribe() {
        try { sb.removeChannel(channel); } catch (e) { }
    };
}

// ---------------------------------------------------------------------------
// FACHADA "collection"
// ---------------------------------------------------------------------------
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
            const query = applyFilter(table, sb.from(table).select('*'), filter);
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

// Recupera una sesión previa si el usuario ya había iniciado sesión.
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
        sb.auth.onAuthStateChange((_event, s) => {
            if (s) { authToken = s.access_token; sb.realtime.setAuth(authToken); }
            else { authToken = null; }
        });
    } catch (e) {
        console.warn('[pb] No se pudo recuperar la sesión:', e);
    }
}

export const pb = {
    authStore,
    collection,
    ready: initSession(),
};
