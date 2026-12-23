// Sala de espera: muestra los jugadores conectados y permite iniciar (anfitrión).
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Screen, Btn, Card, SectionTitle, FadeSlideIn, PopIn } from '../components/UI';
import { CategoryPicker } from '../components/CategoryPicker';
import { colors } from '../theme';
import { useStore } from '../useStore';
import { leaveWaitingRoom, swapTeam, startRoomGame, setRoomCategory } from '../store';

function Slot({ player, teamColor }) {
    if (!player) {
        return (
            <View style={[styles.slot, styles.slotEmpty]}>
                <Text style={styles.slotEmptyText}>Esperando...</Text>
            </View>
        );
    }
    return (
        <View style={[styles.slot, { borderColor: teamColor }]}>
            <Text style={styles.slotName}>{player.username}</Text>
            {player.isHost ? <Text style={styles.slotHost}>👑 ANFITRIÓN</Text> : null}
        </View>
    );
}

export default function WaitingRoomScreen() {
    const s = useStore();
    const room = s.waitingRoom;
    if (!room) return <Screen />;

    const bySlot = (n) => room.players.find((p) => p.slot === n);
    const is2v2 = room.mode === '2v2';

    return (
        <Screen>
            <ScrollView contentContainerStyle={styles.wrap}>
                <View style={styles.headerRow}>
                    <Btn title="← Lobby" variant="secondary" small onPress={leaveWaitingRoom} />
                </View>
                <PopIn style={styles.roomTitleWrap}>
                    <Text style={styles.roomTitle}>🏰 {room.name}</Text>
                </PopIn>

                <FadeSlideIn delay={40}>
                    <Card gradient style={styles.codeCard}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.codeLabel}>CÓDIGO DE SALA</Text>
                            <Text style={styles.codeValue}>{room.code}</Text>
                        </View>
                        <Btn title="📋 Copiar" small variant="secondary" onPress={() => Clipboard.setStringAsync(room.code)} />
                    </Card>
                </FadeSlideIn>

                <FadeSlideIn delay={80}>
                    <SectionTitle color={colors.yellow} style={{ marginTop: 4 }}>🧩 Categoría</SectionTitle>
                    <CategoryPicker
                        categories={s.categories}
                        value={s.category}
                        onSelect={setRoomCategory}
                        disabled={!room.isHost}
                        hint={room.isHost ? 'Elige la temática del tablero para toda la sala.' : 'Solo el anfitrión puede cambiar la categoría.'}
                    />
                </FadeSlideIn>

                <FadeSlideIn delay={120}>
                <SectionTitle color={is2v2 ? colors.accent : colors.primary}>👥 Jugadores ({room.players.length}/{room.maxSlots})</SectionTitle>

                {is2v2 ? (
                    <View style={styles.teamsRow}>
                        <View style={styles.teamCol}>
                            <Text style={[styles.teamTitle, { color: colors.accent }]}>🔵 EQUIPO AZUL</Text>
                            <Slot player={bySlot(1)} teamColor={colors.accent} />
                            <Slot player={bySlot(2)} teamColor={colors.accent} />
                        </View>
                        <View style={styles.teamCol}>
                            <Text style={[styles.teamTitle, { color: colors.primary }]}>🔴 EQUIPO ROJO</Text>
                            <Slot player={bySlot(3)} teamColor={colors.primary} />
                            <Slot player={bySlot(4)} teamColor={colors.primary} />
                        </View>
                    </View>
                ) : (
                    <View style={styles.teamsRow}>
                        <View style={styles.teamCol}>
                            <Text style={[styles.teamTitle, { color: colors.accent }]}>🔵 Jugador 1</Text>
                            <Slot player={bySlot(1)} teamColor={colors.accent} />
                        </View>
                        <View style={styles.teamCol}>
                            <Text style={[styles.teamTitle, { color: colors.primary }]}>🔴 Jugador 2</Text>
                            <Slot player={bySlot(2)} teamColor={colors.primary} />
                        </View>
                    </View>
                )}

                <Text style={styles.info}>📢 Comparte el código con tus amigos para que se unan</Text>

                <View style={styles.actions}>
                    {is2v2 ? <Btn title="🔄 Cambiar Equipo" variant="secondary" style={{ flex: 1 }} onPress={swapTeam} /> : null}
                    {room.isHost ? (
                        <Btn title="🚀 EMPEZAR PARTIDA" style={{ flex: 1 }} onPress={startRoomGame} />
                    ) : (
                        <Btn title="⏳ ESPERANDO AL ANFITRIÓN" variant="secondary" disabled style={{ flex: 1 }} />
                    )}
                </View>
                </FadeSlideIn>
            </ScrollView>
        </Screen>
    );
}

const styles = StyleSheet.create({
    wrap: { padding: 16, paddingBottom: 40 },
    headerRow: { flexDirection: 'row', marginBottom: 8 },
    roomTitleWrap: { marginBottom: 12 },
    roomTitle: { color: colors.text, fontSize: 20, fontWeight: '900' },
    codeCard: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 4 },
    codeLabel: { color: colors.textDim, fontWeight: '800', fontSize: 10, letterSpacing: 1.5 },
    codeValue: { color: colors.yellow, fontSize: 26, fontWeight: '900', letterSpacing: 5, marginTop: 2 },
    teamsRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
    teamCol: { flex: 1, gap: 8 },
    teamTitle: { fontWeight: '800', fontSize: 12, textAlign: 'center', marginBottom: 2 },
    slot: { backgroundColor: colors.panel, borderRadius: 12, borderWidth: 2, padding: 14, alignItems: 'center' },
    slotEmpty: { borderColor: colors.border, borderStyle: 'dashed' },
    slotEmptyText: { color: colors.textDim, fontSize: 12 },
    slotName: { color: colors.text, fontWeight: '800', fontSize: 13 },
    slotHost: { color: colors.yellow, fontSize: 10, fontWeight: '800', marginTop: 3 },
    info: { color: colors.textDim, fontSize: 12, textAlign: 'center', marginTop: 4 },
    actions: { flexDirection: 'row', gap: 10, marginTop: 18 },
});
