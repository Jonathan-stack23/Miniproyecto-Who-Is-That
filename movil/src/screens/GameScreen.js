// Pantalla principal de juego: tablero, fases de eliminar/adivinar y marcador.
import React from 'react';
import { View, Text, StyleSheet, Modal } from 'react-native';
import { Screen, Btn, Card, FadeSlideIn } from '../components/UI';
import { CharacterGrid } from '../components/Board';
import { colors } from '../theme';
import { useStore } from '../useStore';
import {
    teamSlotsOf,
    toggleEliminationSelection, clearElimSelection, confirmElimination,
    finishMyTurn, openGuessModal, closeGuessModal, makeGuess,
} from '../store';

const teamColor = (t) => (t === 'blue' ? colors.accent : t === 'red' ? colors.primary : colors.text);

export default function GameScreen() {
    const s = useStore();
    const g = s.game;
    const mode = g.mode;
    const online = s.app.online;
    const activeSlot = s.activeSlot;
    const chars = s.characters;

    const board = g['p' + activeSlot + 'Board'] || [];
    const aliveSet = new Set(board);
    const eliminatedSet = new Set(chars.filter((c) => !aliveSet.has(c.name)).map((c) => c.name));

    // Marcar selecciones propias y las del compañero (solo 2v2 online).
    const markedMap = {};
    if (s.gamePhase === 'eliminate' && s.gameInteractive) {
        (g.selectedForElimination || []).forEach((n) => { if (aliveSet.has(n)) markedMap[n] = 'self'; });
        if (mode === '2v2' && online) {
            const partnerSlot = teamSlotsOf(s.app.slotAssignment).find((x) => x !== s.app.slotAssignment);
            const pending = (g['p' + partnerSlot + 'Pending'] || []);
            pending.forEach((n) => { if (aliveSet.has(n) && !markedMap[n]) markedMap[n] = 'partner'; });
        }
    }

    const mySecretSlot = online ? s.app.slotAssignment : g.currentPlayer;
    const mySecret = g['p' + mySecretSlot + 'Secret'];

    const onCard = (name) => {
        if (s.gamePhase === 'eliminate' && s.gameInteractive && aliveSet.has(name)) {
            toggleEliminationSelection(name);
        }
    };

    return (
        <Screen>
            {/* Cabecera */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Text style={[styles.turnLabel, { color: teamColor(s.turnClass) }]}>{s.turnLabel}</Text>
                    <View style={styles.roundPill}>
                        <Text style={styles.roundLabel}>{s.roundLabel}</Text>
                    </View>
                </View>
                <SecretCorner secret={mySecret} chars={chars} />
            </View>

            {/* Marcador */}
            {mode === '1v1' ? (
                <View style={styles.scoreRow}>
                    <Score name={g.p1Name} value={(g.p1Board || []).length} color={colors.accent} />
                    <Text style={styles.vs}>VS</Text>
                    <Score name={g.p2Name} value={(g.p2Board || []).length} color={colors.primary} />
                </View>
            ) : (
                <View style={styles.scoreRow}>
                    <View style={styles.scoreCol}>
                        <Score name={g.p1Name} value={(g.p1Board || []).length} color={colors.accent} />
                        <Score name={g.p2Name} value={(g.p2Board || []).length} color={colors.accent} />
                    </View>
                    <Text style={styles.vs}>VS</Text>
                    <View style={styles.scoreCol}>
                        <Score name={g.p3Name} value={(g.p3Board || []).length} color={colors.primary} />
                        <Score name={g.p4Name} value={(g.p4Board || []).length} color={colors.primary} />
                    </View>
                </View>
            )}

            {/* Panel de fase */}
            {s.gamePhase === 'eliminate' && s.gameInteractive ? (
                <FadeSlideIn delay={20}>
                    <Card gradient style={styles.phase}>
                        <Text style={styles.phaseTitle}>🎯 Tu turno - Elimina personajes de tu tablero</Text>
                        <Text style={styles.phaseHint}>
                            Basado en la pregunta/respuesta presencial, toca los personajes que QUIERES QUITAR.
                        </Text>
                        {s.legendVisible ? (
                            <Text style={styles.legend}>
                                <Text style={{ color: colors.primary, fontWeight: '800' }}>⛔ Tú quieres eliminar</Text>
                                {'   '}
                                <Text style={{ color: colors.yellow, fontWeight: '800' }}>👥 Tu compañero quiere eliminar</Text>
                            </Text>
                        ) : null}
                        <Text style={styles.countElim}>Seleccionados para eliminar: <Text style={{ color: colors.yellow, fontWeight: '900' }}>{s.elimCount}</Text></Text>
                        <View style={styles.btnRow}>
                            <Btn title="↺ Limpiar" variant="secondary" style={{ flex: 1 }} small onPress={clearElimSelection} />
                            <Btn title="✔️ CONFIRMAR" style={{ flex: 1.4 }} small onPress={confirmElimination} />
                        </View>
                    </Card>
                </FadeSlideIn>
            ) : null}

            {s.gamePhase === 'guess' && s.gameInteractive ? (
                <FadeSlideIn delay={20}>
                    <Card gradient style={styles.phase}>
                        <Text style={styles.phaseTitle}>🎯 ¿Sabes quién es el personaje del rival?</Text>
                        <Text style={styles.phaseHint}>Si ya lo sabes, adivínalo y gana. Si no, pasa el turno.</Text>
                        <View style={styles.btnRow}>
                            <Btn title="→ PASAR TURNO" variant="secondary" style={{ flex: 1 }} small onPress={finishMyTurn} />
                            <Btn title="🎯 ¡QUIERO ADIVINAR!" variant="guess" style={{ flex: 1.3 }} small onPress={openGuessModal} />
                        </View>
                    </Card>
                </FadeSlideIn>
            ) : null}

            {s.responseMessage ? (
                <Card style={styles.response}><Text style={styles.responseText}>{s.responseMessage}</Text></Card>
            ) : null}

            <View style={styles.boardHead}>
                <View style={styles.boardBar} />
                <Text style={styles.boardTitle}>🎮 Tablero de {s.boardOwner}</Text>
            </View>

            <CharacterGrid
                data={chars}
                eliminatedSet={eliminatedSet}
                markedMap={markedMap}
                onPressCard={s.gamePhase === 'eliminate' && s.gameInteractive ? onCard : undefined}
            />

            {/* Modal de adivinanza */}
            <Modal visible={s.guessOpen} transparent animationType="slide" onRequestClose={closeGuessModal}>
                <View style={styles.guessBackdrop}>
                    <Text style={styles.guessTitle}>🎯 ¿Quién crees que es el personaje del rival?</Text>
                    <View style={{ flex: 1, marginTop: 8 }}>
                        <CharacterGrid
                            data={chars}
                            eliminatedSet={eliminatedSet}
                            onPressCard={(name) => { if (aliveSet.has(name)) makeGuess(name); }}
                        />
                    </View>
                    <View style={styles.guessFooter}>
                        <Btn title="Cancelar" variant="secondary" onPress={closeGuessModal} />
                    </View>
                </View>
            </Modal>
        </Screen>
    );
}

function Score({ name, value, color }) {
    return (
        <View style={[styles.scoreBox, { borderColor: color }]}>
            <Text style={styles.scoreName} numberOfLines={1}>{(name || '').slice(0, 9)}</Text>
            <Text style={styles.scoreValue}>{value}</Text>
        </View>
    );
}

function SecretCorner({ secret, chars }) {
    const char = chars.find((c) => c.name === secret);
    return (
        <View style={styles.corner}>
            <Text style={styles.cornerLabel}>TU PERSONAJE</Text>
            <View style={styles.cornerRow}>
                <Text style={styles.cornerEmoji}>{char ? char.emoji : '❓'}</Text>
                <Text style={styles.cornerName} numberOfLines={1}>
                    {char ? char.name : 'Sin elegir'}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 14, paddingTop: 6 },
    headerLeft: { flex: 1, paddingRight: 10 },
    turnLabel: { fontSize: 16, fontWeight: '900' },
    roundPill: { alignSelf: 'flex-start', marginTop: 5, backgroundColor: colors.panelLight, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 2, borderWidth: 1, borderColor: colors.border },
    roundLabel: { color: colors.textDim, fontSize: 11, fontWeight: '700' },
    corner: { backgroundColor: colors.panel, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 7, borderWidth: 1.5, borderColor: colors.borderLight, alignItems: 'center', minWidth: 108 },
    cornerLabel: { color: colors.textDim, fontSize: 9, fontWeight: '900', letterSpacing: 1 },
    cornerRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
    cornerEmoji: { fontSize: 22 },
    cornerName: { color: colors.text, fontSize: 14, fontWeight: '900', maxWidth: 96 },
    scoreRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 12 },
    scoreCol: { gap: 6, flex: 1 },
    scoreBox: { backgroundColor: colors.panel, borderRadius: 12, borderWidth: 2, paddingHorizontal: 12, paddingVertical: 7, alignItems: 'center', flex: 1 },
    scoreName: { color: colors.text, fontSize: 11, fontWeight: '700' },
    scoreValue: { color: colors.text, fontSize: 18, fontWeight: '900' },
    vs: { color: colors.textDim, fontWeight: '900', fontSize: 14 },
    phase: { marginHorizontal: 12, marginBottom: 8, padding: 14 },
    phaseTitle: { color: colors.text, fontWeight: '900', fontSize: 14 },
    phaseHint: { color: colors.textDim, fontSize: 11.5, marginTop: 5, lineHeight: 16 },
    legend: { fontSize: 11, marginTop: 8 },
    countElim: { color: colors.textDim, fontSize: 12, marginTop: 8, fontWeight: '600' },
    btnRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
    response: { marginHorizontal: 12, marginBottom: 8, backgroundColor: colors.panelLight },
    responseText: { color: colors.text, fontSize: 12.5, textAlign: 'center', fontWeight: '700' },
    boardHead: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, marginTop: 4, marginBottom: 6 },
    boardBar: { width: 4, height: 16, borderRadius: 2, backgroundColor: colors.primary },
    boardTitle: { color: colors.text, fontSize: 14, fontWeight: '900' },
    guessBackdrop: { flex: 1, backgroundColor: colors.bg, paddingTop: 40 },
    guessTitle: { color: colors.text, fontSize: 15, fontWeight: '900', textAlign: 'center', paddingHorizontal: 14 },
    guessFooter: { padding: 12, borderTopWidth: 1, borderTopColor: colors.border },
});
