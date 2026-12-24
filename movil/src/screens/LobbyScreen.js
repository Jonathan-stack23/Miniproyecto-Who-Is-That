// Pantalla Lobby: salas disponibles y estadísticas.
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Modal, TextInput, Pressable } from 'react-native';
import { Screen, Btn, Input, Card, SectionTitle, FadeSlideIn } from '../components/UI';
import Navbar from '../components/Navbar';
import AppFooter from '../components/AppFooter';
import { colors } from '../theme';
import { useStore } from '../useStore';
import {
    openCreateRoomModal, closeCreateRoomModal,
    createRoom, tryJoinRoom, closeJoinRoomModal, confirmJoinRoom,
} from '../store';

export default function LobbyScreen() {
    const s = useStore();
    const [roomName, setRoomName] = useState('');
    const [roomMode, setRoomMode] = useState('1v1');
    const [roomPass, setRoomPass] = useState('');
    const [joinPass, setJoinPass] = useState('');
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    // Buscador por nombre + filtro públicas/privadas.
    const q = search.trim().toLowerCase();
    const filteredRooms = s.rooms.filter((r) => {
        if (filter === 'public' && r.password) return false;
        if (filter === 'private' && !r.password) return false;
        if (q && String(r.name || '').toLowerCase().indexOf(q) === -1) return false;
        return true;
    });

    const openCreate = () => {
        setRoomName(s.currentUser ? `Sala de ${s.currentUser}` : '');
        setRoomMode(s.mode || '1v1');
        setRoomPass('');
        openCreateRoomModal();
    };

    return (
        <Screen>
            <Navbar />
            <ScrollView contentContainerStyle={styles.wrap}>
                <Text style={styles.hint}>💡 Crea una sala o únete con el código · el anfitrión elige el modo y la categoría · ¡a jugar!</Text>

                <FadeSlideIn delay={90}>
                    <View style={styles.sectionHead}>
                        <SectionTitle color={colors.primary} style={{ marginTop: 0, marginBottom: 0, flex: 1 }}>🏰 Salas Disponibles</SectionTitle>
                        <Btn title="➕ CREAR SALA" small onPress={openCreate} />
                    </View>

                    <View style={styles.toolbar}>
                        <View style={styles.search}>
                            <Text style={styles.searchIcon}>🔍</Text>
                            <TextInput
                                style={styles.searchInput}
                                value={search}
                                onChangeText={setSearch}
                                placeholder="Buscar por nombre de sala..."
                                placeholderTextColor={colors.textDim}
                            />
                        </View>
                        <View style={styles.filters}>
                            <FilterChip label="Todas" value="all" active={filter === 'all'} onPress={setFilter} />
                            <FilterChip label="🔓 Públicas" value="public" active={filter === 'public'} onPress={setFilter} />
                            <FilterChip label="🔒 Privadas" value="private" active={filter === 'private'} onPress={setFilter} />
                        </View>
                    </View>

                    <View style={styles.roomsBox}>
                        {s.rooms.length === 0 ? (
                            <View style={styles.emptyBox}><Text style={styles.emptyText}>No hay salas disponibles. ¡Crea una!</Text></View>
                        ) : filteredRooms.length === 0 ? (
                            <View style={styles.emptyBox}><Text style={styles.emptyText}>No hay salas que coincidan con tu búsqueda.</Text></View>
                        ) : (
                            filteredRooms.map((r) => (
                                <Card key={r.id} style={styles.roomItem}>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.roomName}>{r.password ? '🔒 ' : '🔓 '}{r.name}</Text>
                                        <Text style={styles.roomMeta}>{r.mode.toUpperCase()} · Creador: {r.hostName} · 👥 {r.count}/{r.maxPlayers}</Text>
                                    </View>
                                    <Btn title="UNIRSE" small onPress={() => tryJoinRoom(r.code)} />
                                </Card>
                            ))
                        )}
                    </View>
                </FadeSlideIn>

                <FadeSlideIn delay={140}>
                    <SectionTitle color={colors.yellow}>📊 Mis Estadísticas</SectionTitle>
                    <View style={styles.statsRow}>
                        <Stat num={s.stats.wins} label="🏆 Victorias" />
                        <Stat num={s.stats.losses} label="💀 Derrotas" />
                        <Stat num={s.stats.games} label="🎮 Partidas" />
                    </View>
                </FadeSlideIn>

                <AppFooter />
            </ScrollView>

            {/* Modal: crear sala */}
            <Modal visible={s.createRoomOpen} transparent animationType="fade" onRequestClose={closeCreateRoomModal}>
                <View style={styles.backdrop}>
                    <Card style={styles.modalCard}>
                        <Text style={styles.modalTitle}>🏰 Crear Nueva Sala</Text>
                        <Input label="📝 Nombre de la Sala" value={roomName} onChangeText={setRoomName} placeholder="Sala de Juan" maxLength={25} />
                        <Text style={styles.label}>🎯 Modo de Juego</Text>
                        <View style={styles.modePick}>
                            <Btn title="⚔️ 1v1" variant={roomMode === '1v1' ? 'primary' : 'secondary'} style={{ flex: 1 }} small onPress={() => setRoomMode('1v1')} />
                            <Btn title="🛡️ 2v2" variant={roomMode === '2v2' ? 'primary' : 'secondary'} style={{ flex: 1 }} small onPress={() => setRoomMode('2v2')} />
                        </View>
                        <Input label="🔐 Contraseña (opcional)" value={roomPass} onChangeText={setRoomPass} placeholder="Vacío = pública" secureTextEntry maxLength={15} />
                        <View style={styles.modalButtons}>
                            <Btn title="Cancelar" variant="secondary" style={{ flex: 1 }} onPress={closeCreateRoomModal} />
                            <Btn title="✅ CREAR" style={{ flex: 1 }} onPress={() => createRoom(roomName, roomMode, roomPass)} />
                        </View>
                    </Card>
                </View>
            </Modal>

            {/* Modal: unirse a sala con contraseña */}
            <Modal visible={s.joinRoomOpen} transparent animationType="fade" onRequestClose={closeJoinRoomModal}>
                <View style={styles.backdrop}>
                    <Card style={styles.modalCard}>
                        <Text style={styles.modalTitle}>🔐 Unirse a Sala Privada</Text>
                        <Text style={styles.modalSubtitle}>{s.joinRoomName}</Text>
                        <Input label="🔑 Contraseña" value={joinPass} onChangeText={setJoinPass} placeholder="Ingresa la contraseña" secureTextEntry />
                        {s.joinRoomMessage ? <Text style={styles.errText}>{s.joinRoomMessage.text}</Text> : null}
                        <View style={styles.modalButtons}>
                            <Btn title="Cancelar" variant="secondary" style={{ flex: 1 }} onPress={closeJoinRoomModal} />
                            <Btn title="✅ UNIRSE" style={{ flex: 1 }} onPress={() => confirmJoinRoom(joinPass)} />
                        </View>
                    </Card>
                </View>
            </Modal>
        </Screen>
    );
}

function Stat({ num, label }) {
    return (
        <View style={styles.statCard}>
            <Text style={styles.statNum}>{num}</Text>
            <Text style={styles.statLabel}>{label}</Text>
        </View>
    );
}

function FilterChip({ label, value, active, onPress }) {
    return (
        <Pressable style={[styles.chip, active && styles.chipActive]} onPress={() => onPress(value)}>
            <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    wrap: { padding: 16, paddingBottom: 40 },
    hint: { color: colors.textDim, fontSize: 13, lineHeight: 19, marginTop: 10, marginBottom: 4 },
    sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, marginBottom: 10 },
    toolbar: { marginBottom: 10, gap: 8 },
    search: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bg, borderWidth: 1.5, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 12 },
    searchIcon: { fontSize: 14, marginRight: 8 },
    searchInput: { flex: 1, color: colors.text, fontSize: 14, paddingVertical: 10 },
    filters: { flexDirection: 'row', gap: 8 },
    chip: { paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: 'rgba(255,255,255,0.03)' },
    chipActive: { backgroundColor: 'rgba(230,57,70,0.16)', borderColor: colors.primary },
    chipText: { color: colors.textDim, fontSize: 12, fontWeight: '800' },
    chipTextActive: { color: colors.primaryLight },
    roomsBox: {
        minHeight: 260,
        padding: 14,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: 'rgba(15,23,42,0.35)',
        gap: 8,
    },
    emptyBox: { flex: 1, minHeight: 230, alignItems: 'center', justifyContent: 'center' },
    emptyText: { color: colors.textDim },
    roomItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
    roomName: { color: colors.text, fontWeight: '800', fontSize: 14 },
    roomMeta: { color: colors.textDim, fontSize: 11, marginTop: 3 },
    statsRow: { flexDirection: 'row', gap: 10 },
    statCard: { flex: 1, backgroundColor: colors.panel, borderRadius: 12, paddingVertical: 14, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
    statNum: { color: colors.text, fontSize: 22, fontWeight: '900' },
    statLabel: { color: colors.textDim, fontSize: 10, marginTop: 2 },
    backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'center', padding: 20 },
    modalCard: { padding: 18 },
    modalTitle: { color: colors.text, fontSize: 18, fontWeight: '900', marginBottom: 12 },
    modalSubtitle: { color: colors.textDim, marginBottom: 10 },
    label: { color: colors.textDim, fontSize: 12, fontWeight: '700', marginBottom: 5 },
    modePick: { flexDirection: 'row', gap: 8, marginBottom: 12 },
    modalButtons: { flexDirection: 'row', gap: 10, marginTop: 6 },
    errText: { color: colors.primary, fontSize: 13, fontWeight: '700', marginTop: 4 },
});
