// =============================================================================
// MOTOR DE JUEGO + ESTADO GLOBAL  (porte de pb_public/index.js a React Native)
// -----------------------------------------------------------------------------
// Se conserva la misma lógica del juego web. Lo único que cambia es que en vez
// de tocar el DOM, aquí actualizamos un objeto de estado ("ui") y avisamos a
// React mediante el patrón useSyncExternalStore (subscribe / getState).
// =============================================================================
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { pb } from './pb';
import { supabase } from './supabase';
import { characters } from './characters';
import AVATARS from './avatars';
import { CATEGORY_META, getCategoryCharacters, allCharacters } from './categories';

// ---------------- HELPERS DE PERSONAJES ----------------
// Busca en TODAS las categorías (la partida puede ser de cualquiera de ellas).
export function getCharByName(name) {
    return allCharacters.find((c) => c.name === name);
}
export { characters };

// ---------------- ESTADO GLOBAL ----------------
const appState = {
    currentUser: null,
    gameMode: '1v1',
    currentRoom: null,
    slotAssignment: 1,
    online: false,
    myPlayerId: null,
    isHost: false,
    endShown: false,
    elimKey: null,
};

let gameData = null;
let playersCache = [];
let elimPendingSaveTimer = null;
let unsubscribers = [];

const gameState = {
    mode: '1v1',
    p1Name: '', p2Name: '', p3Name: '', p4Name: '',
    p1Secret: '', p2Secret: '', p3Secret: '', p4Secret: '',
    p1Board: [], p2Board: [], p3Board: [], p4Board: [],
    p1Confirmed: false, p2Confirmed: false, p3Confirmed: false, p4Confirmed: false,
    p1Pending: [], p2Pending: [], p3Pending: [], p4Pending: [],
    currentPlayer: 1,
    round: 1,
    selectionStep: 'setup',
    passTarget: null,
    selectedForElimination: [],
    selectionOrder: [],
    selectionIndex: 0,
};

// Interfaz de usuario (lo que React pinta)
const ui = {
    screen: 'auth',
    ready: false,
    currentUser: null,
    stats: { wins: 0, losses: 0, games: 0 },

    // auth
    authTab: 'login',
    authMessage: null,
    regMessage: null,
    busy: false,

    // recuperar contraseña
    recoverOpen: false,
    recoverMessage: null,

    // lobby
    rooms: [],
    mode: '1v1',
    roomSearch: '',
    roomFilter: 'all',   // 'all' | 'public' | 'private'
    createRoomOpen: false,
    joinRoomOpen: false,
    joinRoomName: '',
    joinRoomCode: null,
    joinRoomMessage: null,

    // editar perfil
    editProfileOpen: false,
    profileMessage: null,
    profileUsername: '',
    profileAvatar: null,      // nombre de archivo de avatar o URL ya guardada
    profileAvatarUri: null,   // vista previa local al elegir una foto del dispositivo
    avatarPresets: AVATARS,   // lista de avatares disponibles (empaquetada + refresco desde la web)

    // avatar actual del usuario (para el navbar)
    avatar: null,

    // categoría (temática del tablero) elegida antes de jugar
    category: 'smash',
    categories: CATEGORY_META,

    // sala de espera
    waitingRoom: null,

    // selección de personaje secreto
    selectionTitle: '',
    selectionInfo: '',
    selCount: getCategoryCharacters('smash').length,

    // pantalla de paso (local)
    passInfo: { avatar: '🔵', title: '', subtitle: '', hint: '⚠️ El otro jugador NO debe mirar', showButton: true },

    // pantalla de juego
    gamePhase: null,          // 'eliminate' | 'guess' | null
    gameInteractive: false,
    activeSlot: 1,
    turnLabel: '',
    turnClass: 'blue',
    roundLabel: 'Ronda 1',
    boardOwner: '',
    legendVisible: false,
    responseMessage: null,
    elimCount: 0,
    guessOpen: false,

    // fin de partida
    endOpen: false,
    endInfo: null,

    // EL IMPOSTOR (juego local: pasar el dispositivo)
    imp: {
        phase: 'setup',   // setup | pass | card | clues | vote | voteresult | result
        players: 4,
        impostors: 1,
        category: 'smash',
        index: 0,         // jugador al que le toca ver la carta
        word: '',
        impostorSet: [],
        isImpostor: false,
        alive: [],        // jugadores que siguen en juego
        lastElim: null,   // { idx, wasImpostor, endReason }
        result: null,
    },
};

// ---------------- SNAPSHOT / SUSCRIPCIÓN REACT ----------------
const listeners = new Set();
let snapshot = null;

function buildSnapshot() {
    return {
        ...ui,
        characters: activeChars(),
        app: { ...appState },
        game: { ...gameState },
        gameData: gameData ? { ...gameData } : null,
        players: playersCache.slice(),
    };
}
function emit() {
    snapshot = buildSnapshot();
    listeners.forEach((l) => l());
}
export function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}
export function getState() {
    if (!snapshot) snapshot = buildSnapshot();
    return snapshot;
}

function set(partial) {
    Object.assign(ui, partial);
    emit();
}

// ---------------- CATEGORÍA ACTIVA ----------------
// Devuelve la lista de personajes de la categoría seleccionada ahora mismo.
function activeChars() {
    return getCategoryCharacters(ui.category);
}

// Cambia la categoría y reinicia el conteo de personajes mostrado.
export function setCategory(id) {
    set({ category: id, selCount: getCategoryCharacters(id).length });
}

// ---------------- UTILIDADES ----------------
export function getPlayersList() {
    return gameState.mode === '2v2' ? [1, 2, 3, 4] : [1, 2];
}
function getPlayerName(p) { return gameState['p' + p + 'Name']; }
function getPlayerSecret(p) { return gameState['p' + p + 'Secret']; }
function getPlayerBoard(p) { return gameState['p' + p + 'Board']; }
function setPlayerBoard(p, val) { gameState['p' + p + 'Board'] = val; }
export function getPlayerTeam(p) {
    if (gameState.mode !== '2v2') return null;
    return (p === 1 || p === 2) ? 'blue' : 'red';
}
function getRivalTeam() {
    const cur = gameState.currentPlayer;
    if (gameState.mode === '2v2') return (cur === 1 || cur === 2) ? [3, 4] : [1, 2];
    return [cur === 1 ? 2 : 1];
}
export function teamSlotsOf(slot) {
    if (gameState.mode !== '2v2') return [slot];
    return slot <= 2 ? [1, 2] : [3, 4];
}
function teamCaptainSlot(slot) {
    if (gameState.mode !== '2v2') return slot;
    return slot <= 2 ? 1 : 3;
}
function turnOrder() {
    return gameState.mode === '2v2' ? [1, 3] : [1, 2];
}
export function teamDisplay(team) {
    return team === 'blue' ? '🔵 EQUIPO AZUL' : '🔴 EQUIPO ROJO';
}
function getNextPlayerOrder() {
    if (gameState.mode === '2v2') return [1, 3, 2, 4];
    return [1, 2];
}
function teamAllConfirmed() {
    return teamSlotsOf(appState.slotAssignment).every((s) => gameState['p' + s + 'Confirmed']);
}
function generateRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
}

function clearSubscriptions() {
    unsubscribers.forEach((unsub) => { try { unsub(); } catch (e) { } });
    unsubscribers = [];
}

function alertMsg(text, title = 'Aviso') {
    Alert.alert(title, text);
}
function ask(title, message, confirmText = 'Sí') {
    return new Promise((resolve) => {
        Alert.alert(title, message, [
            { text: 'Cancelar', style: 'cancel', onPress: () => resolve(false) },
            { text: confirmText, onPress: () => resolve(true) },
        ]);
    });
}

// Helpers de acceso a datos de salas
async function getRoomPlayers(roomId) {
    const list = await pb.collection('room_players').getFullList({ filter: `room="${roomId}"`, sort: 'slot' });
    playersCache = list;
    return list;
}
async function getRoomByCode(code) {
    return await pb.collection('rooms').getFirstListItem(`code="${code}"`);
}

// =============================================================================
// AUTENTICACIÓN
// =============================================================================
export function switchAuthTab(tab) {
    set({ authTab: tab, authMessage: null, regMessage: null });
}

export async function doRegister(username, email, password, password2) {
    username = (username || '').trim();
    email = (email || '').trim();
    if (!username || username.length < 3) return set({ regMessage: { text: '❌ El usuario debe tener al menos 3 caracteres', type: 'error' } });
    if (!email || !email.includes('@')) return set({ regMessage: { text: '❌ Email inválido', type: 'error' } });
    if (!password || password.length < 8) return set({ regMessage: { text: '❌ La contraseña debe tener al menos 8 caracteres', type: 'error' } });
    if (password !== password2) return set({ regMessage: { text: '❌ Las contraseñas no coinciden', type: 'error' } });

    set({ busy: true, regMessage: null });
    try {
        await pb.collection('users').create({
            username, email, password, passwordConfirm: password2,
            wins: 0, losses: 0, games: 0,
        });
        set({ busy: false, regMessage: { text: '✅ ¡Cuenta creada! Ahora inicia sesión.', type: 'success' }, authTab: 'login' });
    } catch (e) {
        const data = (e && e.response && e.response.data) || {};
        let msg = '❌ ' + ((e && e.response && e.response.message) || e.message || 'No se pudo crear la cuenta');
        if (data.username) msg = '❌ El usuario ya existe';
        if (data.email) msg = '❌ El email ya está registrado';
        set({ busy: false, regMessage: { text: msg, type: 'error' } });
    }
}

export async function doLogin(email, password) {
    email = (email || '').trim();
    if (!email || !password) return set({ authMessage: { text: '❌ Rellena todos los campos', type: 'error' } });
    set({ busy: true, authMessage: null });
    try {
        await pb.collection('users').authWithPassword(email, password);
        appState.currentUser = (pb.authStore.record && (pb.authStore.record.username || pb.authStore.record.email)) || null;
        set({ busy: false });
        await enterLobby();
    } catch (e) {
        set({ busy: false, authMessage: { text: '❌ Email o contraseña incorrectos', type: 'error' } });
    }
}

export async function doLogout() {
    const ok = await ask('Cerrar sesión', '¿Seguro que quieres cerrar sesión?', 'Salir');
    if (!ok) return;
    pb.authStore.clear();
    appState.currentUser = null;
    appState.currentRoom = null;
    clearSubscriptions();
    set({ screen: 'auth', authMessage: null, authTab: 'login' });
}

export async function checkExistingSession() {
    await pb.ready;
    set({ ready: true });
    if (pb.authStore.isValid && pb.authStore.record) {
        try {
            await pb.collection('users').authRefresh();
            appState.currentUser = (pb.authStore.record && (pb.authStore.record.username || pb.authStore.record.email)) || null;
            await enterLobby();
        } catch (e) {
            pb.authStore.clear();
        }
    }
}

// ---------------- RECUPERAR CONTRASEÑA ----------------
// El correo que envía EmailJS trae un enlace a la PÁGINA WEB, donde el usuario
// define su nueva contraseña (Supabase exige abrir ese enlace para autorizar el
// cambio). Desde la app solo pedimos el envío del correo.
export function openRecover() {
    set({ recoverOpen: true, recoverMessage: null });
}

export function closeRecover() {
    set({ recoverOpen: false, recoverMessage: null });
}

export async function doRecoverPassword(email) {
    email = (email || '').trim();
    if (!email || !email.includes('@')) return set({ recoverMessage: { text: '❌ Email inválido', type: 'error' } });

    set({ busy: true, recoverMessage: null });
    try {
        // Llama a la Edge Function, que genera el enlace y lo manda con EmailJS.
        const { error } = await supabase.functions.invoke('password-reset', { body: { email } });
        if (error) throw error;
        set({ busy: false, recoverMessage: { text: '✅ Si el correo existe, te enviamos un enlace. Revisa tu bandeja (y spam).', type: 'success' } });
    } catch (e) {
        set({ busy: false, recoverMessage: { text: '❌ No se pudo enviar el correo. Inténtalo más tarde.', type: 'error' } });
    }
}

// =============================================================================
// LOBBY
// =============================================================================
export async function enterLobby(target = 'home') {
    const rec = pb.authStore.record;
    appState.slotAssignment = 1;
    set({
        screen: target === 'play' ? 'lobby' : 'home',
        currentUser: appState.currentUser,
        avatar: (rec && rec.avatar_url) || null,
        stats: { wins: (rec && rec.wins) || 0, losses: (rec && rec.losses) || 0, games: (rec && rec.games) || 0 },
        waitingRoom: null,
    });
    await subscribeLobby();
    await loadRooms();
}

// ---------------- NAVBAR (Inicio / Adivinar) ----------------
export function showHome() { set({ screen: 'home' }); }
export function showLobby() { set({ screen: 'lobby' }); }

// ============ EL IMPOSTOR (LOCAL / PASAR EL DISPOSITIVO) ============
// Juego local para 2 a 14 personas en un mismo dispositivo. A cada uno se le
// muestra en privado una carta: la mayoría ve la palabra secreta (un personaje
// de la categoría elegida) y los impostores no la conocen. Después se dan
// pistas por turnos, se hace UNA votación (se expulsa a un jugador) y se repite
// el bucle hasta que caiga un impostor o solo queden 2 jugadores (impostor escapa).
export function openImpostor() {
    set({ screen: 'impostor', imp: { ...ui.imp, phase: 'setup', players: 4, impostors: 1 } });
}

export function impChangePlayers(delta) {
    const players = Math.min(14, Math.max(2, ui.imp.players + delta));
    const impostors = Math.min(Math.max(1, players - 1), ui.imp.impostors);
    set({ imp: { ...ui.imp, players, impostors } });
}

export function impChangeImpostors(delta) {
    const max = Math.max(1, ui.imp.players - 1);
    const impostors = Math.min(max, Math.max(1, ui.imp.impostors + delta));
    set({ imp: { ...ui.imp, impostors } });
}

export function impSetCategory(id) {
    set({ imp: { ...ui.imp, category: id } });
}

export function impStart() {
    const pool = getCategoryCharacters(ui.imp.category);
    if (!pool.length) { Alert.alert('Sin palabras', 'Esa categoría no tiene palabras disponibles.'); return; }
    const word = pool[Math.floor(Math.random() * pool.length)].name;
    // Asigna los impostores al azar.
    const idx = [...Array(ui.imp.players).keys()];
    for (let i = idx.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    const impostorSet = idx.slice(0, ui.imp.impostors);
    const alive = [...Array(ui.imp.players).keys()];
    set({ imp: { ...ui.imp, phase: 'pass', index: 0, word, impostorSet, isImpostor: false, alive, lastElim: null, result: null } });
}

export function impReveal() {
    const isImpostor = ui.imp.impostorSet.includes(ui.imp.index);
    set({ imp: { ...ui.imp, phase: 'card', isImpostor } });
}

export function impNext() {
    const nextIndex = ui.imp.index + 1;
    if (nextIndex < ui.imp.players) {
        set({ imp: { ...ui.imp, phase: 'pass', index: nextIndex, isImpostor: false } });
    } else {
        set({ imp: { ...ui.imp, phase: 'clues' } });
    }
}

export function impGoVote() {
    set({ imp: { ...ui.imp, phase: 'vote' } });
}

// Una sola votación: el grupo expulsa al jugador elegido. Decide si el juego
// termina (atrapado / escapado) o si se vuelve a la fase de pistas.
export function impCastVote(target) {
    const alive = ui.imp.alive.filter((i) => i !== target);
    const wasImpostor = ui.imp.impostorSet.includes(target);
    const impostorsLeft = ui.imp.impostorSet.filter((i) => alive.includes(i));
    let endReason = null;
    if (wasImpostor && impostorsLeft.length === 0) endReason = 'caught';
    else if (!wasImpostor && alive.length <= 2) endReason = 'escaped';
    set({ imp: { ...ui.imp, alive, lastElim: { idx: target, wasImpostor, endReason }, phase: 'voteresult' } });
}

// Continúa tras el resumen de la votación: resultado final o vuelta a pistas.
export function impVoteContinue() {
    const e = ui.imp.lastElim;
    if (e && e.endReason) {
        const caught = e.endReason === 'caught';
        set({
            imp: {
                ...ui.imp, phase: 'result',
                result: {
                    caught,
                    impostorNames: ui.imp.impostorSet.map((i) => `Jugador ${i + 1}`),
                    word: ui.imp.word,
                },
            },
        });
    } else {
        set({ imp: { ...ui.imp, phase: 'clues' } });
    }
}

// ---------------- AVATAR ----------------
// "avatar_url" en la base de datos puede ser:
//   - el nombre de archivo de un avatar predefinido (servido por la web)
//   - una URL    -> foto subida a Supabase Storage
const WEB_ORIGIN = 'https://who-isthat.netlify.app';

// Refresca desde la web la lista de avatares. Si falla (sin red), se conserva
// la lista empaquetada (AVATARS) y se reintenta en la próxima apertura.
let avatarPresetsLoaded = false;
async function loadAvatarPresets() {
    if (avatarPresetsLoaded) return;
    try {
        const res = await fetch(WEB_ORIGIN + '/assets/avatars/manifest.json', { headers: { 'Cache-Control': 'no-cache' } });
        if (res.ok) {
            const list = await res.json();
            if (Array.isArray(list) && list.length) set({ avatarPresets: list });
        }
        avatarPresetsLoaded = true;
    } catch {
        // sin red: se mantiene la lista empaquetada
    }
}

export function avatarUri(val) {
    if (!val || typeof val !== 'string') return null;
    if (/^(https?:|data:|blob:|file:)/.test(val)) return val;
    return WEB_ORIGIN + '/assets/avatars/' + val;
}

// Fotos de perfil de los jugadores (username -> avatar_url) para las salas
// online. Se cargan de la tabla "profiles" de Supabase.
let playerAvatars = {};
async function loadPlayerAvatars() {
    try {
        const { data } = await supabase.from('profiles').select('username,avatar_url');
        (data || []).forEach((p) => {
            if (p.username) playerAvatars[p.username] = p.avatar_url || null;
        });
    } catch {
        // sin perfiles: se usa el respaldo 🔵/🔴
    }
    return playerAvatars;
}

// ---------------- EDITAR PERFIL ----------------
export function openEditProfile() {
    const rec = pb.authStore.record || {};
    loadAvatarPresets();
    set({
        editProfileOpen: true,
        profileMessage: null,
        profileUsername: rec.username || '',
        profileAvatar: rec.avatar_url || null,
        profileAvatarUri: null,
    });
}

export function closeEditProfile() {
    set({ editProfileOpen: false, profileMessage: null });
}

export function setProfileUsername(v) {
    set({ profileUsername: v });
}

// Elige uno de los avatares predefinidos.
export function pickPresetAvatar(name) {
    set({ profileAvatar: name, profileAvatarUri: null });
}

// Abre la galería del dispositivo para elegir una foto de perfil.
export async function pickAvatarFromDevice() {
    try {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) return alertMsg('Necesitamos permiso para acceder a tus fotos', 'Permiso');
        const res = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });
        if (res.canceled || !res.assets || !res.assets.length) return;
        set({ profileAvatarUri: res.assets[0].uri });
    } catch (e) {
        alertMsg('No se pudo abrir la galería');
    }
}

// Guarda los cambios del perfil: usuario, avatar (opcional) y contraseña (opcional).
// Para cambiar la contraseña hay que escribir la contraseña actual (se verifica).
export async function saveProfile(password, password2, currentPassword) {
    const rec = pb.authStore.record;
    if (!rec) return;
    const username = (ui.profileUsername || '').trim();
    if (!username) return set({ profileMessage: { text: '❌ El usuario no puede estar vacío', type: 'error' } });
    if (password && !currentPassword) return set({ profileMessage: { text: '❌ Escribe tu contraseña actual para cambiarla', type: 'error' } });
    if (password && password.length < 8) return set({ profileMessage: { text: '❌ La contraseña debe tener al menos 8 caracteres', type: 'error' } });
    if (password !== password2) return set({ profileMessage: { text: '❌ Las contraseñas no coinciden', type: 'error' } });

    set({ busy: true, profileMessage: { text: '⏳ Guardando…', type: 'success' } });
    try {
        let avatarUrl = ui.profileAvatar;

        // Si eligió una foto del dispositivo, la sube al bucket "avatars".
        if (ui.profileAvatarUri) {
            const uri = ui.profileAvatarUri;
            const contentType = uri.endsWith('.png') ? 'image/png' : 'image/jpeg';
            const ext = contentType === 'image/png' ? 'png' : 'jpg';
            const arrayBuffer = await (await fetch(uri)).arrayBuffer();
            const path = rec.id + '/avatar-' + Date.now() + '.' + ext;
            const up = await supabase.storage.from('avatars').upload(path, arrayBuffer, { contentType, upsert: true });
            if (up.error) throw up.error;
            const pub = supabase.storage.from('avatars').getPublicUrl(path);
            avatarUrl = pub.data.publicUrl;
        }

        // Actualiza nombre + avatar en la tabla profiles.
        const upd = await supabase.from('profiles').update({ username, avatar_url: avatarUrl || null }).eq('id', rec.id);
        if (upd.error) throw upd.error;

        // Cambia la contraseña (solo si escribió una nueva).
        if (password) {
            // Verifica la contraseña actual antes de permitir el cambio.
            const { error: checkErr } = await supabase.auth.signInWithPassword({ email: rec.email, password: currentPassword });
            if (checkErr) { set({ busy: false, profileMessage: { text: '❌ Tu contraseña actual no es correcta', type: 'error' } }); return; }
            const au = await supabase.auth.updateUser({ password });
            if (au.error) throw au.error;
        }

        // Refleja los cambios en el estado local.
        rec.username = username;
        rec.avatar_url = avatarUrl;
        playerAvatars[username] = avatarUrl || null;
        appState.currentUser = username;
        set({
            busy: false,
            currentUser: username,
            avatar: avatarUrl || null,
            profileAvatar: avatarUrl,
            profileAvatarUri: null,
            profileMessage: { text: '✅ ¡Perfil actualizado!', type: 'success' },
        });
        setTimeout(() => { if (ui.editProfileOpen) set({ editProfileOpen: false, profileMessage: null }); }, 900);
    } catch (e) {
        set({ busy: false, profileMessage: { text: '❌ No se pudo guardar: ' + ((e && e.message) || 'error'), type: 'error' } });
    }
}

export function selectMode(mode) {
    appState.gameMode = mode;
    gameState.mode = mode;
    set({ screen: 'welcome', mode });
}

export function goToLobby() {
    set({ endOpen: false });
    if (appState.online) { onlineGoToLobby(); return; }
    enterLobby('play');
}

// ---------------- NAVEGACIÓN CON EL BOTÓN "ATRÁS" (Android) ----------------
// Devuelve true si la app manejó el evento (NO debe cerrarse).
export function handleBack() {
    // 1) Si hay un modal abierto, lo cerramos.
    if (ui.recoverOpen) { closeRecover(); return true; }
    if (ui.editProfileOpen) { closeEditProfile(); return true; }
    if (ui.guessOpen) { closeGuessModal(); return true; }
    if (ui.createRoomOpen) { closeCreateRoomModal(); return true; }
    if (ui.joinRoomOpen) { closeJoinRoomModal(); return true; }

    // 2) Según la pantalla actual, volvemos a la anterior.
    switch (ui.screen) {
        case 'lobby':
            showHome();
            return true;
        case 'waiting':
            leaveWaitingRoom();
            return true;
        case 'welcome':
            goToLobby();
            return true;
        case 'pass':
        case 'selection':
            cancelAndBack();
            return true;
        case 'game':
            confirmExitGame();
            return true;
        case 'impostor':
            confirmExitImpostor();
            return true;
        default:
            return false; // auth / lobby: se permite el comportamiento por defecto
    }
}

async function confirmExitGame() {
    const ok = await ask('Salir de la partida', '¿Seguro que quieres volver al lobby?', 'Salir');
    if (!ok) return;
    goToLobby();
}

// Botón "atrás" durante una partida del Impostor: pide confirmación antes de salir.
async function confirmExitImpostor() {
    const ok = await ask('Salir de la partida', '¿Seguro que quieres salir?', 'Salir');
    if (!ok) return;
    showHome();
}

// ---------------- SALAS ----------------
async function subscribeLobby() {
    clearSubscriptions();
    try {
        const unsubRooms = await pb.collection('rooms').subscribe('*', () => loadRooms());
        const unsubPlayers = await pb.collection('room_players').subscribe('*', () => loadRooms());
        unsubscribers.push(unsubRooms, unsubPlayers);
    } catch (e) { /* sin realtime */ }
}

export async function loadRooms() {
    try {
        const rooms = await pb.collection('rooms').getFullList({ filter: 'status="waiting"', sort: '-@rowid' });
        const players = await pb.collection('room_players').getFullList();
        const list = rooms.map((r) => {
            const maxPlayers = r.mode === '1v1' ? 2 : 4;
            const count = players.filter((p) => p.room === r.id).length;
            return { id: r.id, code: r.code, name: r.name, mode: r.mode, password: r.password, hostName: r.hostName, count, maxPlayers };
        });
        set({ rooms: list });
    } catch (e) {
        set({ rooms: [] });
    }
}

export function openCreateRoomModal() {
    set({ createRoomOpen: true, mode: appState.gameMode || '1v1' });
}
export function closeCreateRoomModal() { set({ createRoomOpen: false }); }

export function setLobbyModeForCreate(mode) { appState.gameMode = mode; set({ mode }); }

export async function createRoom(name, mode, password) {
    name = (name || '').trim() || 'Sala Sin Nombre';
    password = password || '';
    try {
        let code;
        for (let i = 0; i < 20; i++) {
            code = generateRoomCode();
            try { await pb.collection('rooms').getFirstListItem(`code="${code}"`); }
            catch (e) { break; }
        }
        const user = pb.authStore.record;
        // La categoría se guarda en la sala para que TODOS los jugadores usen
        // el mismo tablero. Si la columna no existe aún en Supabase, creamos la
        // sala sin ella (el juego usa la categoría "Videojuegos" por defecto).
        let room;
        try {
            room = await pb.collection('rooms').create({
                code, name, mode, password,
                hostId: user.id, hostName: user.username, status: 'waiting',
                category: ui.category,
            });
        } catch (e) {
            room = await pb.collection('rooms').create({
                code, name, mode, password,
                hostId: user.id, hostName: user.username, status: 'waiting',
            });
        }
        await pb.collection('room_players').create({
            room: room.id, user: user.id, username: user.username,
            slot: 1, team: 'blue', isHost: true,
        });
        appState.currentRoom = room.id;
        appState.slotAssignment = 1;
        set({ createRoomOpen: false });
        await enterWaitingRoom(room);
    } catch (e) {
        alertMsg('No se pudo crear la sala: ' + ((e && e.response && e.response.message) || e.message));
    }
}

export async function tryJoinRoom(code) {
    let room;
    try { room = await getRoomByCode(code); }
    catch (e) { return alertMsg('Sala no encontrada'); }

    const players = await getRoomPlayers(room.id);
    const maxPlayers = room.mode === '1v1' ? 2 : 4;
    if (players.length >= maxPlayers) return alertMsg('La sala está llena');

    if (room.password) {
        set({ joinRoomOpen: true, joinRoomName: room.name, joinRoomCode: code, joinRoomMessage: null });
    } else {
        await joinRoom(code);
    }
}

export function closeJoinRoomModal() { set({ joinRoomOpen: false }); }

export async function confirmJoinRoom(password) {
    const code = ui.joinRoomCode;
    let room;
    try { room = await getRoomByCode(code); } catch (e) { return; }
    if (room.password !== (password || '')) {
        return set({ joinRoomMessage: { text: '❌ Contraseña incorrecta', type: 'error' } });
    }
    set({ joinRoomOpen: false });
    await joinRoom(code);
}

async function joinRoom(code) {
    let room;
    try { room = await getRoomByCode(code); } catch (e) { return; }

    const players = await getRoomPlayers(room.id);
    const maxPlayers = room.mode === '1v1' ? 2 : 4;
    const user = pb.authStore.record;

    let me = players.find((p) => p.user === user.id);
    if (!me) {
        if (players.length >= maxPlayers) return alertMsg('La sala está llena');
        const takenSlots = players.map((p) => p.slot);
        let newSlot = 1;
        for (let i = 1; i <= maxPlayers; i++) {
            if (!takenSlots.includes(i)) { newSlot = i; break; }
        }
        const team = room.mode === '2v2' ? (newSlot <= 2 ? 'blue' : 'red') : (newSlot === 1 ? 'blue' : 'red');
        me = await pb.collection('room_players').create({
            room: room.id, user: user.id, username: user.username,
            slot: newSlot, team, isHost: false,
        });
    }

    appState.currentRoom = room.id;
    appState.slotAssignment = me.slot;
    await enterWaitingRoom(room);
}

async function enterWaitingRoom(room) {
    appState.gameMode = room.mode;
    gameState.mode = room.mode;
    const category = room.category || 'smash';
    // Todos los jugadores que entran a la sala adoptan la misma categoría.
    set({
        screen: 'waiting', mode: room.mode, category,
        selCount: getCategoryCharacters(category).length,
        waitingRoom: { id: room.id, code: room.code, name: room.name, mode: room.mode, category, players: [], maxSlots: room.mode === '1v1' ? 2 : 4 },
    });
    await subscribeWaitingRoom(room.id);
    await loadWaiting();
}

async function subscribeWaitingRoom(roomId) {
    clearSubscriptions();
    try {
        const unsubPlayers = await pb.collection('room_players').subscribe('*', () => loadWaiting(), { filter: `room="${roomId}"` });
        const unsubRoom = await pb.collection('rooms').subscribe('*', (e) => {
            if (e.record.id !== roomId) return;
            if (e.action === 'delete') {
                appState.currentRoom = null;
                alertMsg('La sala fue cerrada');
                enterLobby();
            } else if (e.record.status === 'playing') {
                onRoomStarted(e.record);
            } else {
                // La categoría (u otros datos) de la sala cambió: refrescamos.
                loadWaiting();
            }
        }, { filter: `id="${roomId}"` });
        unsubscribers.push(unsubPlayers, unsubRoom);
    } catch (e) { /* sin realtime */ }
}

export async function loadWaiting() {
    const roomId = appState.currentRoom;
    if (!roomId) return;
    let room, players;
    try {
        room = await pb.collection('rooms').getOne(roomId);
        players = await getRoomPlayers(roomId);
    } catch (e) { return; }

    const me = players.find((p) => p.user === (pb.authStore.record && pb.authStore.record.id));
    const category = room.category || 'smash';
    set({
        category,
        selCount: getCategoryCharacters(category).length,
        waitingRoom: {
            id: room.id, code: room.code, name: room.name, mode: room.mode, category,
            maxSlots: room.mode === '1v1' ? 2 : 4,
            players: players.map((p) => ({ id: p.id, user: p.user, username: p.username, slot: p.slot, team: p.team, isHost: p.isHost })),
            isHost: !!(me && me.isHost),
        },
    });
}

// El anfitrión cambia la categoría de la sala (todos la adoptan).
export async function setRoomCategory(id) {
    if (!appState.currentRoom) { setCategory(id); return; }
    try {
        await pb.collection('rooms').update(appState.currentRoom, { category: id });
    } catch (e) {
        // Si la columna no existe, al menos cambiamos localmente.
    }
    setCategory(id);
}

export async function swapTeam() {
    let room, players;
    try {
        room = await pb.collection('rooms').getOne(appState.currentRoom);
        players = await getRoomPlayers(appState.currentRoom);
    } catch (e) { return; }
    if (room.mode !== '2v2') return;

    const me = players.find((p) => p.user === pb.authStore.record.id);
    if (!me) return;

    const map = { 1: 3, 2: 4, 3: 1, 4: 2 };
    const targetSlot = map[me.slot];
    const teamFor = (slot) => (slot <= 2 ? 'blue' : 'red');
    const other = players.find((p) => p.slot === targetSlot);

    try {
        if (other) await pb.collection('room_players').update(other.id, { slot: me.slot, team: teamFor(me.slot) });
        await pb.collection('room_players').update(me.id, { slot: targetSlot, team: teamFor(targetSlot) });
        appState.slotAssignment = targetSlot;
        await loadWaiting();
    } catch (e) {
        alertMsg('No se pudo cambiar de equipo');
    }
}

export async function leaveWaitingRoom() {
    const ok = await ask('Salir de la sala', '¿Seguro que quieres salir de la sala?', 'Salir');
    if (!ok) return;
    const roomId = appState.currentRoom;
    clearSubscriptions();
    try {
        const players = await getRoomPlayers(roomId);
        const me = players.find((p) => p.user === pb.authStore.record.id);
        if (me && me.isHost) {
            await pb.collection('rooms').delete(roomId);
        } else {
            if (me) await pb.collection('room_players').delete(me.id);
            const remaining = players.filter((p) => p.id !== (me && me.id));
            if (remaining.length === 0) {
                await pb.collection('rooms').delete(roomId);
            } else if (!remaining.some((p) => p.isHost)) {
                await pb.collection('room_players').update(remaining[0].id, { isHost: true });
            }
        }
    } catch (e) { }
    appState.currentRoom = null;
    await enterLobby();
}

export async function startRoomGame() {
    let room, players;
    try {
        room = await pb.collection('rooms').getOne(appState.currentRoom);
        players = await getRoomPlayers(appState.currentRoom);
    } catch (e) { return; }

    const me = players.find((p) => p.user === pb.authStore.record.id);
    if (!me || !me.isHost) return alertMsg('Solo el anfitrión puede empezar');
    const maxPlayers = room.mode === '1v1' ? 2 : 4;
    if (players.length < maxPlayers) return alertMsg('Faltan jugadores');

    await pb.collection('rooms').update(room.id, { status: 'playing' });
}

// =============================================================================
// MOTOR DE JUEGO ONLINE
// =============================================================================
async function onRoomStarted(room) {
    const players = await getRoomPlayers(room.id);
    const me = players.find((p) => p.user === pb.authStore.record.id);
    if (!me) return alertMsg('No estás en esta sala');

    appState.online = true;
    appState.myPlayerId = me.id;
    appState.slotAssignment = me.slot;
    appState.isHost = me.isHost;
    appState.endShown = false;
    gameState.mode = room.mode;
    // Todos los dispositivos juegan con la categoría guardada en la sala.
    const category = room.category || 'smash';
    set({ category, selCount: getCategoryCharacters(category).length });

    clearSubscriptions();
    await subscribeGame(room.id);

    if (me.isHost) {
        const exists = await fetchGameState();
        if (!exists) {
            try {
                await pb.collection('game_states').create({
                    room: room.id, currentPlayer: 1, round: 1, phase: 'selectSecret', winnerSlot: 0,
                });
            } catch (e) { }
        }
    }
    await loadPlayerAvatars();
    refreshGameState(15);
}

async function subscribeGame(roomId) {
    try {
        const unsubState = await pb.collection('game_states').subscribe('*', (e) => {
            if (e.record.room !== roomId) return;
            gameData = e.record;
            renderGameByState();
        }, { filter: `room="${roomId}"` });
        const unsubPlayers = await pb.collection('room_players').subscribe('*', (e) => {
            if (e.record.room !== roomId) return;
            renderGameByState();
        }, { filter: `room="${roomId}"` });
        const unsubRoom = await pb.collection('rooms').subscribe('*', (e) => {
            if (e.record.id !== roomId || e.action !== 'delete') return;
            appState.online = false;
            appState.currentRoom = null;
            appState.myPlayerId = null;
            appState.isHost = false;
            appState.endShown = false;
            gameData = null;
            clearSubscriptions();
            alertMsg('El anfitrión cerró la sala');
            enterLobby();
        }, { filter: `id="${roomId}"` });
        unsubscribers.push(unsubState, unsubPlayers, unsubRoom);
    } catch (e) { /* sin realtime */ }
}

async function fetchGameState() {
    try {
        const list = await pb.collection('game_states').getFullList({ filter: `room="${appState.currentRoom}"` });
        if (list.length) { gameData = list[0]; return true; }
    } catch (e) { }
    return false;
}

async function refreshGameState(retries) {
    const ok = await fetchGameState();
    if (ok) { renderGameByState(); return; }
    if (retries > 0) setTimeout(() => refreshGameState(retries - 1), 500);
}

function syncPlayers(players) {
    getPlayersList().forEach((slot) => {
        const p = players.find((x) => x.slot === slot);
        gameState['p' + slot + 'Name'] = p ? p.username : ('Jugador ' + slot);
        gameState['p' + slot + 'Secret'] = p ? (p.secret || '') : '';
        gameState['p' + slot + 'Board'] = p ? (p.board || []) : [];
        gameState['p' + slot + 'Confirmed'] = p ? !!p.elimConfirmed : false;
        gameState['p' + slot + 'Pending'] = p ? (p.elimPending || []) : [];
    });
}

async function renderGameByState() {
    if (!appState.online || !gameData) return;
    const players = await getRoomPlayers(appState.currentRoom);
    syncPlayers(players);

    if (gameData.phase !== 'finished') {
        appState.endShown = false;
        Object.assign(ui, { endOpen: false });
    }

    if (gameData.phase === 'finished') {
        showOnlineEnd(gameData);
        return;
    }

    gameState.round = gameData.round;
    const myTurn = teamSlotsOf(appState.slotAssignment).includes(gameData.currentPlayer);

    if (!myTurn) {
        if (gameData.phase === 'selectSecret') {
            showOnlineSecretWaiting(gameData.currentPlayer);
        } else {
            showOnlineWaiting(gameData.currentPlayer);
        }
        return;
    }

    gameState.currentPlayer = appState.slotAssignment;

    if (gameData.phase === 'selectSecret') {
        gameState.selectedForElimination = [];
        openOnlineSecretSelection();
    } else if (gameData.phase === 'eliminate') {
        const elimKey = gameData.currentPlayer + '-' + gameData.round;
        if (appState.elimKey !== elimKey) {
            appState.elimKey = elimKey;
            gameState.selectedForElimination = [];
        }
        hideResponseMessage();
        startTurnEliminatePhase();
        if (gameState.mode === '2v2' && gameState['p' + appState.slotAssignment + 'Confirmed'] && !teamAllConfirmed()) {
            showResponseMessage('⏳ Ya confirmaste. Esperando que tu compañero también confirme…');
        } else {
            emit();
        }
    } else if (gameData.phase === 'guess') {
        gameState.selectedForElimination = [];
        hideResponseMessage();
        startTurnGuessPhase();
    }
}

function showOnlineWaiting(slot) {
    gameState.currentPlayer = appState.slotAssignment;
    gameState.selectedForElimination = [];

    const team = getPlayerTeam(slot);
    const who = gameState.mode === '2v2' ? teamDisplay(team) : getPlayerName(slot);

    ui.activeSlot = appState.slotAssignment;
    ui.gamePhase = null;
    ui.gameInteractive = false;
    ui.legendVisible = false;
    ui.guessOpen = false;
    renderHeader(slot, true);
    ui.turnLabel = `TURNO DE ${who}`;
    ui.turnClass = team || (slot === 1 ? 'blue' : 'red');
    ui.responseMessage = `⏳ Turno de ${who}. Espera a que juegue…`;
    set({ screen: 'game' });
}

function showOnlineSecretWaiting(slot) {
    set({
        screen: 'pass',
        passInfo: {
            avatar: gameState.mode === '2v2' ? (slot <= 2 ? '🔵' : '🔴') : (slot === 1 ? '🔵' : '🔴'),
            avatarUri: avatarUri(playerAvatars[getPlayerName(slot)]),
            title: `⏳ ${getPlayerName(slot)} elige su personaje secreto`,
            subtitle: 'Espera tu turno…',
            hint: '🎮 Cada jugador juega desde su propio dispositivo',
            showButton: false,
        },
    });
}

function openOnlineSecretSelection() {
    const mySlot = appState.slotAssignment;
    const myPick = gameState['p' + mySlot + 'Secret'] || '';
    let title, info;
    if (gameState.mode === '2v2') {
        const partner = teamSlotsOf(mySlot).find((s) => s !== mySlot);
        const partnerPick = gameState['p' + partner + 'Secret'] || '';
        title = `🎯 ${teamDisplay(getPlayerTeam(mySlot))} - Elijan juntos su PERSONAJE SECRETO`;
        info = `Los dos deben pulsar el MISMO personaje. ${getPlayerName(partner)} eligió: ${partnerPick || '— (aún no)'}.`;
        if (myPick) info += ` Tú elegiste: ${myPick}. Nadie más debe ver tu pantalla 👀`;
    } else {
        title = `🎯 ${getPlayerName(mySlot)} - Elige tu PERSONAJE SECRETO`;
        info = 'Pulsa TU personaje. Nadie más debe ver tu pantalla 👀';
    }
    set({ screen: 'selection', selectionTitle: title, selectionInfo: info, selCount: activeChars().length });
}

export async function pickSecret(name) {
    if (appState.online) { await confirmMySecret(name); return; }
    selectSecretChar(name);
}

async function confirmMySecret(name) {
    try {
        const data = { secret: name };
        if (gameState.mode !== '2v2') data.board = activeChars().map((c) => c.name);
        await pb.collection('room_players').update(appState.myPlayerId, data);
        await advanceSecretSelection();
    } catch (e) {
        alertMsg('No se pudo guardar tu personaje secreto');
    }
}

async function advanceSecretSelection() {
    const players = await getRoomPlayers(appState.currentRoom);

    if (gameState.mode === '2v2') {
        const teams = [[1, 2], [3, 4]];
        const agreed = (t) => {
            const a = (players.find((p) => p.slot === t[0]) || {}).secret || '';
            const b = (players.find((p) => p.slot === t[1]) || {}).secret || '';
            return (a && b && a === b) ? a : null;
        };
        const missing = teams.find((t) => !agreed(t));
        if (missing) {
            await pb.collection('game_states').update(gameData.id, { phase: 'selectSecret', currentPlayer: missing[0] });
            return;
        }
        const board = activeChars().map((c) => c.name);
        for (const t of teams) {
            const secret = agreed(t);
            await Promise.all(players.filter((p) => t.includes(p.slot))
                .map((p) => pb.collection('room_players').update(p.id, { secret, board })));
        }
        await pb.collection('game_states').update(gameData.id, { phase: 'eliminate', currentPlayer: 1, round: 1 });
        return;
    }

    const next = getPlayersList().find((slot) => {
        const p = players.find((x) => x.slot === slot);
        return !p || !p.secret;
    });
    if (next) {
        await pb.collection('game_states').update(gameData.id, { phase: 'selectSecret', currentPlayer: next });
    } else {
        await pb.collection('game_states').update(gameData.id, { phase: 'eliminate', currentPlayer: 1, round: 1 });
    }
}

function rivalSlots(slot) {
    if (gameState.mode === '2v2') return slot <= 2 ? [3, 4] : [1, 2];
    return [slot === 1 ? 2 : 1];
}

async function onlineFinishTurn() {
    const order = turnOrder();
    const myCap = teamCaptainSlot(appState.slotAssignment);
    const curIdx = order.indexOf(myCap);
    const next = order[(curIdx + 1) % order.length];
    let round = gameData.round;
    if (next === 1) round++;
    await pb.collection('game_states').update(gameData.id, {
        currentPlayer: next, round, phase: 'eliminate',
    });
}

async function onlineMakeGuess(guessedChar) {
    const players = await getRoomPlayers(appState.currentRoom);
    const rivals = rivalSlots(appState.slotAssignment);
    const rivalSecrets = players.filter((p) => rivals.includes(p.slot)).map((p) => p.secret);
    const hit = rivalSecrets.includes(guessedChar);

    set({ guessOpen: false });

    if (hit) {
        await pb.collection('game_states').update(gameData.id, {
            phase: 'finished', winnerSlot: appState.slotAssignment,
        });
    } else {
        showResponseMessage(`❌ ¡Fallaste! El personaje del rival NO era ${guessedChar}. Sigue intentando.`);
        setTimeout(() => { hideResponseMessage(); onlineFinishTurn(); }, 2200);
    }
}

async function showOnlineEnd(gs) {
    if (appState.endShown) { set({ endOpen: true }); return; }
    appState.endShown = true;

    const winnerSlot = gs.winnerSlot;
    const winnerName = gameState['p' + winnerSlot + 'Name'] || '—';
    const winTeam = getPlayerTeam(winnerSlot);

    let endInfo;
    if (gameState.mode === '2v2') {
        endInfo = {
            mode: '2v2',
            title: `🏆 ¡GANADORES: ${winTeam === 'blue' ? '🔵 EQUIPO AZUL' : '🔴 EQUIPO ROJO'}!`,
            subtitle: `${winnerName} adivinó el personaje secreto del equipo rival.`,
            entries: [1, 2, 3, 4].map((p) => ({ slot: p, name: gameState['p' + p + 'Name'], secret: gameState['p' + p + 'Secret'], team: getPlayerTeam(p) })),
        };
    } else {
        endInfo = {
            mode: '1v1',
            title: `🏆 ¡GANADOR: ${winnerName}!`,
            subtitle: `${winnerName} adivinó el personaje secreto del rival.`,
            entries: [1, 2].map((p) => ({ slot: p, name: gameState['p' + p + 'Name'], secret: gameState['p' + p + 'Secret'], team: p === 1 ? 'blue' : 'red' })),
        };
    }
    endInfo.stats = buildStatsRows(gs.round);
    endInfo.online = true;

    // Estadísticas del jugador logueado
    const iWon = gameState.mode === '2v2'
        ? (getPlayerTeam(appState.slotAssignment) === winTeam)
        : (appState.slotAssignment === winnerSlot);
    await saveStats(iWon);

    set({ screen: 'game', endOpen: true, endInfo });
}

async function saveStats(iWon) {
    const rec = pb.authStore.record;
    if (!rec) return;
    const stats = { wins: rec.wins || 0, losses: rec.losses || 0, games: (rec.games || 0) + 1 };
    if (iWon) stats.wins++; else stats.losses++;
    try {
        const updated = await pb.collection('users').update(rec.id, stats);
        pb.authStore.save(pb.authStore.token, updated);
        set({ stats: { wins: updated.wins || 0, losses: updated.losses || 0, games: updated.games || 0 } });
    } catch (e) { console.warn('[stats] No se pudieron guardar:', e); }
}

function buildStatsRows(rounds) {
    const rows = [{ label: '🌀 Rondas totales:', value: String(rounds) }];
    getPlayersList().forEach((slot) => {
        const icon = gameState.mode === '2v2'
            ? (getPlayerTeam(slot) === 'blue' ? '🔵' : '🔴')
            : (slot === 1 ? '🔵' : '🔴');
        rows.push({ label: `${icon} ${gameState['p' + slot + 'Name']} le quedaban:`, value: `${(gameState['p' + slot + 'Board'] || []).length} personajes` });
    });
    return rows;
}

export async function onlineRematch() {
    if (!appState.isHost) return alertMsg('Solo el anfitrión puede iniciar la revancha');
    try {
        const players = await getRoomPlayers(appState.currentRoom);
        await Promise.all(players.map((p) => pb.collection('room_players').update(p.id, { secret: '', board: [] })));
        await pb.collection('game_states').update(gameData.id, {
            currentPlayer: 1, round: 1, phase: 'selectSecret', winnerSlot: 0,
        });
        appState.endShown = false;
        set({ endOpen: false });
    } catch (e) { }
}

export async function onlineGoToLobby() {
    const roomId = appState.currentRoom;
    appState.online = false;
    appState.currentRoom = null;
    appState.myPlayerId = null;
    appState.isHost = false;
    appState.endShown = false;
    gameData = null;
    clearSubscriptions();
    if (roomId) { try { await pb.collection('rooms').delete(roomId); } catch (e) { } }
    await enterLobby('play');
}

// =============================================================================
// CONFIGURACIÓN / JUEGO LOCAL (pasar el dispositivo)
// =============================================================================
export function startSetup(names) {
    if (gameState.mode === '1v1') {
        gameState.p1Name = (names.p1 || '').trim() || 'Jugador 1';
        gameState.p2Name = (names.p2 || '').trim() || 'Jugador 2';
    } else {
        gameState.p1Name = (names.p1 || '').trim() || 'Jugador 1';
        gameState.p2Name = (names.p2 || '').trim() || 'Jugador 2';
        gameState.p3Name = (names.p3 || '').trim() || 'Jugador 3';
        gameState.p4Name = (names.p4 || '').trim() || 'Jugador 4';
    }
    startSetupCommon();
}

function startSetupCommon() {
    const players = getPlayersList();
    players.forEach((p) => setPlayerBoard(p, activeChars().map((c) => c.name)));
    gameState.round = 1;
    gameState.selectionOrder = players;
    gameState.selectionIndex = 0;
    const first = gameState.selectionOrder[0];
    openPassScreen(first, { action: 'selectSecret', player: first });
}

function openPassScreen(playerNumber, target) {
    gameState.passTarget = target;
    const team = getPlayerTeam(playerNumber);
    let avatar;
    if (gameState.mode === '2v2') {
        avatar = team === 'blue' ? '🔵' : '🔴';
    } else {
        avatar = playerNumber === 1 ? '🔵' : '🔴';
    }
    set({
        screen: 'pass',
        passInfo: {
            avatar,
            title: `Turno de ${getPlayerName(playerNumber)}`,
            subtitle: `Pasa el dispositivo a ${getPlayerName(playerNumber)}`,
            hint: '⚠️ El otro jugador NO debe mirar',
            showButton: true,
        },
    });
}

export function dismissPass() {
    const target = gameState.passTarget;
    if (!target) return;
    gameState.passTarget = null;
    if (target.action === 'selectSecret') {
        openSelection(target.player, 'secret');
    } else if (target.action === 'startMyTurn') {
        gameState.currentPlayer = target.player;
        gameState.selectedForElimination = [];
        startTurnEliminatePhase();
    }
}

function openSelection(player, type) {
    const team = getPlayerTeam(player);
    const teamStr = gameState.mode === '2v2' ? ` (${team === 'blue' ? '🔵 Equipo Azul' : '🔴 Equipo Rojo'})` : '';
    gameState.selectionStep = type;
    set({
        screen: 'selection',
        selectionTitle: `🎯 ${getPlayerName(player)}${teamStr} - Elige tu PERSONAJE SECRETO`,
        selectionInfo: 'Pulsa TU personaje. Los demás NO deben mirar 👀',
        selCount: activeChars().length,
    });
}

function selectSecretChar(name) {
    const player = gameState.selectionOrder[gameState.selectionIndex];
    gameState['p' + player + 'Secret'] = name;
    gameState.selectionIndex++;
    if (gameState.selectionIndex < gameState.selectionOrder.length) {
        const next = gameState.selectionOrder[gameState.selectionIndex];
        openPassScreen(next, { action: 'selectSecret', player: next });
    } else {
        openPassScreen(1, { action: 'startMyTurn', player: 1 });
    }
}

export async function cancelAndBack() {
    const ok = await ask('Cancelar', '¿Seguro que quieres cancelar y volver?');
    if (!ok) return;
    if (appState.currentRoom) {
        pb.collection('rooms').getOne(appState.currentRoom)
            .then((room) => enterWaitingRoom(room))
            .catch(() => { appState.currentRoom = null; enterLobby(); });
    } else {
        goToLobby();
    }
}

// ---------------- FASE: ELIMINAR ----------------
function startTurnEliminatePhase() {
    ui.activeSlot = gameState.currentPlayer;
    ui.gamePhase = 'eliminate';
    ui.gameInteractive = true;
    ui.legendVisible = (gameState.mode === '2v2' && appState.online);
    ui.guessOpen = false;
    ui.elimCount = gameState.selectedForElimination.length;
    renderHeader(gameState.currentPlayer, false);
    set({ screen: 'game' });
}

function renderHeader(p, isWaiting) {
    const team = getPlayerTeam(p);
    const name = getPlayerName(p);
    ui.turnLabel = (gameState.mode === '2v2' && appState.online)
        ? `TURNO ${teamDisplay(team)}`
        : `TURNO DE ${name}`;
    ui.turnClass = team || (p === 1 ? 'blue' : 'red');
    ui.roundLabel = `Ronda ${gameState.round}`;
    ui.boardOwner = name;
}

export function toggleEliminationSelection(charName) {
    const idx = gameState.selectedForElimination.indexOf(charName);
    if (idx > -1) gameState.selectedForElimination.splice(idx, 1);
    else gameState.selectedForElimination.push(charName);
    ui.elimCount = gameState.selectedForElimination.length;
    scheduleElimPendingSave();
    emit();
}

export function clearElimSelection() {
    gameState.selectedForElimination = [];
    ui.elimCount = 0;
    scheduleElimPendingSave();
    emit();
}

function scheduleElimPendingSave() {
    if (gameState.mode !== '2v2' || !appState.online || !appState.myPlayerId) return;
    clearTimeout(elimPendingSaveTimer);
    elimPendingSaveTimer = setTimeout(async () => {
        try {
            await pb.collection('room_players').update(appState.myPlayerId, {
                elimPending: [...gameState.selectedForElimination],
            });
        } catch (e) { }
    }, 350);
}

export async function confirmElimination() {
    const count = gameState.selectedForElimination.length;
    if (count === 0) {
        const ok = await ask('Sin selección', 'No has seleccionado ningún personaje. ¿Continuar sin eliminar a nadie?', 'Continuar');
        if (!ok) return;
    } else {
        const ok = await ask('Confirmar eliminación', `¿Seguro que quieres ELIMINAR ${count} personaje(s) de tu tablero?`, 'Eliminar');
        if (!ok) return;
    }

    if (appState.online) { confirmOnlineElimination(count); return; }

    const p = gameState.currentPlayer;
    const board = getPlayerBoard(p);
    const newBoard = board.filter((n) => !gameState.selectedForElimination.includes(n));
    setPlayerBoard(p, newBoard);

    gameState.selectedForElimination = [];
    ui.elimCount = 0;
    showResponseMessage(`✅ Eliminaste ${count} personaje(s). ${count === 0 ? '' : `Quedan ${newBoard.length} vivos en tu tablero.`}`);

    setTimeout(() => {
        hideResponseMessage();
        startTurnGuessPhase();
    }, 1800);
}

async function updateTeamBoard(slot, board) {
    const players = await getRoomPlayers(appState.currentRoom);
    const slots = teamSlotsOf(slot);
    await Promise.all(players
        .filter((p) => slots.includes(p.slot))
        .map((p) => pb.collection('room_players').update(p.id, { board })));
}

async function confirmOnlineElimination(count) {
    const mySlot = appState.slotAssignment;
    clearTimeout(elimPendingSaveTimer);

    if (gameState.mode !== '2v2') {
        const board = gameState['p' + mySlot + 'Board'] || [];
        const newBoard = board.filter((n) => !gameState.selectedForElimination.includes(n));
        gameState.selectedForElimination = [];
        try {
            await updateTeamBoard(mySlot, newBoard);
            await pb.collection('game_states').update(gameData.id, { phase: 'guess' });
        } catch (e) { }
        return;
    }

    const selected = [...gameState.selectedForElimination];
    try {
        await pb.collection('room_players').update(appState.myPlayerId, {
            elimPending: selected,
            elimConfirmed: true,
        });

        const players = await getRoomPlayers(appState.currentRoom);
        const mates = players.filter((p) => teamSlotsOf(mySlot).includes(p.slot));
        const allConfirmed = mates.length >= 2 && mates.every((p) => p.elimConfirmed);

        if (!allConfirmed) {
            showResponseMessage('⏳ Ya confirmaste tus eliminados. Esperando que tu compañero también confirme…');
            return;
        }

        const toEliminate = new Set();
        mates.forEach((p) => (p.elimPending || []).forEach((n) => toEliminate.add(n)));
        const board = gameState['p' + mySlot + 'Board'] || [];
        const newBoard = board.filter((n) => !toEliminate.has(n));

        await updateTeamBoard(mySlot, newBoard);
        await Promise.all(mates.map((p) => pb.collection('room_players').update(p.id, {
            elimConfirmed: false, elimPending: [],
        })));
        gameState.selectedForElimination = [];
        await pb.collection('game_states').update(gameData.id, { phase: 'guess' });
    } catch (e) { }
}

// ---------------- FASE: ADIVINAR ----------------
function startTurnGuessPhase() {
    ui.gamePhase = 'guess';
    ui.gameInteractive = true;
    ui.guessOpen = false;
    ui.activeSlot = gameState.currentPlayer;
    ui.elimCount = 0;
    set({ screen: 'game' });
}

function getNextTurn() {
    const order = getNextPlayerOrder();
    const curIdx = order.indexOf(gameState.currentPlayer);
    return order[(curIdx + 1) % order.length];
}

export function finishMyTurn() {
    if (appState.online) { onlineFinishTurn(); return; }

    const next = getNextTurn();
    gameState.currentPlayer = next;
    if (gameState.mode === '2v2') {
        if (next === 1 || next === 3) gameState.round++;
    } else {
        if (next === 1) gameState.round++;
    }
    openPassScreen(next, { action: 'startMyTurn', player: next });
}

export function openGuessModal() { set({ guessOpen: true }); }
export function closeGuessModal() { set({ guessOpen: false }); }

export function makeGuess(guessedChar) {
    set({ guessOpen: false });
    if (appState.online) { onlineMakeGuess(guessedChar); return; }

    const rivals = getRivalTeam();
    const rivalSecrets = rivals.map((r) => getPlayerSecret(r));
    const hit = rivalSecrets.includes(guessedChar);

    if (hit) {
        endGame(gameState.currentPlayer);
    } else {
        showResponseMessage(`❌ ¡Fallaste! El personaje del rival NO era ${guessedChar}. Sigue intentando.`);
        setTimeout(() => {
            hideResponseMessage();
            finishMyTurn();
        }, 2200);
    }
}

function showResponseMessage(text) { set({ responseMessage: text }); }
function hideResponseMessage() { set({ responseMessage: null }); }

// ---------------- FIN DE JUEGO (LOCAL) ----------------
async function endGame(winnerNum) {
    const winner = getPlayerName(winnerNum);
    const team = getPlayerTeam(winnerNum);

    let endInfo;
    if (gameState.mode === '2v2') {
        const winTeam = team === 'blue' ? '🔵 EQUIPO AZUL' : '🔴 EQUIPO ROJO';
        endInfo = {
            mode: '2v2',
            title: `🏆 ¡GANADORES: ${winTeam}!`,
            subtitle: `${winner} adivinó el personaje secreto del equipo rival.`,
            entries: [1, 2, 3, 4].map((p) => ({ slot: p, name: gameState['p' + p + 'Name'], secret: gameState['p' + p + 'Secret'], team: getPlayerTeam(p) })),
        };
    } else {
        endInfo = {
            mode: '1v1',
            title: `🏆 ¡GANADOR: ${winner}!`,
            subtitle: `${winner} adivinó el personaje secreto del rival.`,
            entries: [1, 2].map((p) => ({ slot: p, name: gameState['p' + p + 'Name'], secret: gameState['p' + p + 'Secret'], team: p === 1 ? 'blue' : 'red' })),
        };
    }
    endInfo.stats = buildStatsRows(gameState.round);
    endInfo.online = false;

    await saveStatsLocal(winnerNum, team);

    if (appState.currentRoom) {
        const roomId = appState.currentRoom;
        appState.currentRoom = null;
        clearSubscriptions();
        pb.collection('rooms').delete(roomId).catch(() => { });
    }

    set({ endOpen: true, endInfo });
}

async function saveStatsLocal(winnerNum, team) {
    const rec = pb.authStore.record;
    if (!rec) return;
    const stats = { wins: rec.wins || 0, losses: rec.losses || 0, games: (rec.games || 0) + 1 };
    if (gameState.mode === '2v2') {
        const amIWinner = (appState.currentUser === gameState.p1Name || appState.currentUser === gameState.p2Name) ? (team === 'blue') : (team === 'red');
        if (amIWinner) stats.wins++; else stats.losses++;
    } else {
        if (appState.currentUser === getPlayerName(winnerNum)) stats.wins++;
        else if (appState.currentUser === getPlayerName(winnerNum === 1 ? 2 : 1)) stats.losses++;
    }
    try {
        const updated = await pb.collection('users').update(rec.id, stats);
        pb.authStore.save(pb.authStore.token, updated);
        set({ stats: { wins: updated.wins || 0, losses: updated.losses || 0, games: updated.games || 0 } });
    } catch (e) { console.warn('[stats] No se pudieron guardar (local):', e); }
}

export async function rematch() {
    set({ endOpen: false });
    if (appState.online) { onlineRematch(); return; }
    set({ screen: 'welcome' });
}
