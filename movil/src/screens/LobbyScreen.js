// Pantalla Lobby: modos de juego, salas disponibles y estadísticas.
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Modal, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, Logo, Btn, Input, Card, SectionTitle, FadeSlideIn, PopIn } from '../components/UI';
import { colors, gradients } from '../theme';
import { useStore } from '../useStore';
import {
    doLogout, selectMode, openCreateRoomModal, closeCreateRoomModal,
    createRoom, tryJoinRoom, closeJoinRoomModal, confirmJoinRoom,
} from '../store';

function ModeCard({ icon, title, desc, tag, color, onPress }) {
    return (
        <Pressable style={({ pressed }) => [{ flex: 1, opacity: pressed ? 0.85 : 1 }]} onPress={onPress}>
            <LinearGradient
                colors={gradients.panel}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.modeCard, { borderColor: color }]}
            >
                <Text style={styles.modeIcon}>{icon}</Text>
                <Text style={styles.modeTitle}>{title}</Text>
                <Text style={styles.modeDesc}>{desc}</Text>
                <Text style={[styles.modeTag, { color }]}>{tag}</Text>
            </LinearGradient>
        </Pressable>
    );
}

export default function LobbyScreen() {
    const s = useStore();
    const [roomName, setRoomName] = useState('');
    const [roomMode, setRoomMode] = useState('1v1');
    const [roomPass, setRoomPass] = useState('');
    const [joinPass, setJoinPass] = useState('');

    const openCreate = () => {
        setRoomName(s.currentUser ? `Sala de ${s.currentUser}` : '');
        setRoomMode(s.mode || '1v1');
        setRoomPass('');
        openCreateRoomModal();
    };

    return (
        <Screen>
            <ScrollView contentContainerStyle={styles.wrap}>
                <View style={styles.header}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.hello}>🎮 {s.currentUser}</Text>
                    </View>
                    <Btn title="🚪 Salir" variant="secondary" small onPress={doLogout} />
                </View>

                <PopIn style={styles.brandRow}>
                    <Logo size={46} />
                    <View style={{ marginLeft: 12 }}>
                        <Text style={styles.brandTitle}>SMASH LOBBY</Text>
                        <Text style={styles.brandSub}>Adivina Quién · Edición Torneo</Text>
                    </View>
                </PopIn>

                <FadeSlideIn delay={40}>
                    <SectionTitle color={colors.accent}>🎮 Modos de Juego</SectionTitle>
                    <View style={styles.modeRow}>
                        <ModeCard icon="⚔️" title="MODO 1v1" desc="2 jugadores cara a cara" tag="2 JUGADORES" color={colors.accent} onPress={() => selectMode('1v1')} />
                        <ModeCard icon="🛡️⚔️🛡️" title="MODO 2v2" desc="2 parejas compitiendo" tag="4 JUGADORES" color={colors.primary} onPress={() => selectMode('2v2')} />
                    </View>
                </FadeSlideIn>

                <FadeSlideIn delay={90}>
                    <View style={styles.sectionHead}>
                        <SectionTitle color={colors.primary} style={{ marginTop: 0, marginBottom: 0, flex: 1 }}>🏰 Salas Disponibles</SectionTitle>
                        <Btn title="➕ CREAR SALA" small onPress={openCreate} />
                    </View>

                    {s.rooms.length === 0 ? (
                        <Card style={styles.emptyCard}><Text style={styles.emptyText}>No hay salas disponibles. ¡Crea una!</Text></Card>
                    ) : (
                        s.rooms.map((r) => (
                            <Card key={r.id} style={styles.roomItem}>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.roomName}>{r.password ? '🔒 ' : '🔓 '}{r.name}</Text>
                                    <Text style={styles.roomMeta}>{r.mode.toUpperCase()} · Creador: {r.hostName} · 👥 {r.count}/{r.maxPlayers}</Text>
                                </View>
                                <Btn title="UNIRSE" small onPress={() => tryJoinRoom(r.code)} />
                            </Card>
                        ))
                    )}
                </FadeSlideIn>

                <FadeSlideIn delay={140}>
                    <SectionTitle color={colors.yellow}>📊 Mis Estadísticas</SectionTitle>
                    <View style={styles.statsRow}>
                        <Stat num={s.stats.wins} label="🏆 Victorias" />
                        <Stat num={s.stats.losses} label="💀 Derrotas" />
                        <Stat num={s.stats.games} label="🎮 Partidas" />
                    </View>
                </FadeSlideIn>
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

const styles = StyleSheet.create({
    wrap: { padding: 16, paddingBottom: 40 },
    header: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
    hello: { color: colors.text, fontSize: 15, fontWeight: '700' },
    brandRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10, marginBottom: 4 },
    brandTitle: { color: colors.primary, fontSize: 22, fontWeight: '900', letterSpacing: 2 },
    brandSub: { color: colors.textDim, fontSize: 11, fontWeight: '700', marginTop: 2, letterSpacing: 0.5 },
    sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16, marginBottom: 10 },
    modeRow: { flexDirection: 'row', gap: 10 },
    modeCard: { borderRadius: 14, padding: 12, borderWidth: 1.5, alignItems: 'center' },
    modeIcon: { fontSize: 26 },
    modeTitle: { color: colors.text, fontWeight: '800', marginTop: 4, fontSize: 13 },
    modeDesc: { color: colors.textDim, fontSize: 11, textAlign: 'center', marginTop: 2 },
    modeTag: { fontSize: 10, fontWeight: '800', marginTop: 6 },
    emptyCard: { alignItems: 'center' },
    emptyText: { color: colors.textDim },
    roomItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, paddingVertical: 12 },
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
