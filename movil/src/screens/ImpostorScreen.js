// EL IMPOSTOR (juego local): un mismo dispositivo se pasa entre 2 y 14 jugadores.
// A cada uno se le muestra en privado si le tocó la palabra o es el impostor.
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Screen, Btn, Card, FadeSlideIn, PopIn, Pulse } from '../components/UI';
import Navbar from '../components/Navbar';
import AppFooter from '../components/AppFooter';
import { CategoryPicker } from '../components/CategoryPicker';
import { colors } from '../theme';
import { useStore } from '../useStore';
import {
    showHome, impChangePlayers, impChangeImpostors,
    impSetCategory, impStart, impReveal, impNext, impGoVote, impCastVote, impVoteContinue,
} from '../store';

export default function ImpostorScreen() {
    const s = useStore();
    switch (s.imp.phase) {
        case 'pass': return <PassPhase />;
        case 'card': return <CardPhase />;
        case 'clues': return <CluesPhase />;
        case 'vote': return <VotePhase />;
        case 'voteresult': return <VoteResultPhase />;
        case 'result': return <ResultPhase />;
        default: return <SetupPhase />;
    }
}

// ------------------------------- CONFIGURACIÓN -------------------------------
function Stepper({ label, value, onChange, hint }) {
    return (
        <View style={styles.stepperRow}>
            <Text style={styles.stepLabel}>{label}</Text>
            <View style={styles.stepper}>
                <Pressable style={styles.stepBtn} onPress={() => onChange(-1)} hitSlop={6}>
                    <Text style={styles.stepBtnText}>−</Text>
                </Pressable>
                <Text style={styles.stepValue}>{value}</Text>
                <Pressable style={styles.stepBtn} onPress={() => onChange(1)} hitSlop={6}>
                    <Text style={styles.stepBtnText}>+</Text>
                </Pressable>
            </View>
            {hint ? <Text style={styles.stepperHint}>{hint}</Text> : null}
        </View>
    );
}

function SetupPhase() {
    const s = useStore();
    const imp = s.imp;
    const max = Math.max(1, imp.players - 1);
    return (
        <Screen>
            <Navbar />
            <ScrollView contentContainerStyle={styles.wrap} showsVerticalScrollIndicator={false}>
                <PopIn style={styles.hero}>
                    <Text style={styles.bigTitle}>EL IMPOSTOR</Text>
                    <Text style={styles.tagline}>Un dispositivo para todos. A uno le toca el impostor y no conoce la palabra…</Text>
                </PopIn>

                <FadeSlideIn delay={60}>
                    <Text style={styles.sectionTitle}>🎲 Categoría de las palabras</Text>
                    <CategoryPicker
                        categories={s.categories}
                        value={imp.category}
                        onSelect={impSetCategory}
                        hint="Las palabras serán los personajes de esta categoría."
                    />
                </FadeSlideIn>

                <FadeSlideIn delay={120}>
                    <Card style={{ marginTop: 16 }}>
                        <Stepper label="👥 Número de jugadores (2 a 14)" value={imp.players} onChange={impChangePlayers} />
                        <Stepper label="🕵️ Número de impostores" value={imp.impostors} onChange={impChangeImpostors} hint={`Máximo de impostores: ${max}`} />
                        <Btn title="🃏 REPARTIR LA PALABRA" style={{ marginTop: 18 }} onPress={impStart} />
                    </Card>
                </FadeSlideIn>

                <Btn title="← Volver al inicio" variant="secondary" style={{ marginTop: 16 }} onPress={showHome} />

                {/* Footer global: se oculta al repartir la palabra (SetupPhase) */}
                <AppFooter />
            </ScrollView>
        </Screen>
    );
}

// --------------------------------- REPARTO -----------------------------------
function PassPhase() {
    const s = useStore();
    return (
        <Screen>
            <View style={styles.center}>
                <PopIn>
                    <Pulse>
                        <View style={styles.bigCircle}><Text style={styles.bigEmoji}>🃏</Text></View>
                    </Pulse>
                </PopIn>
                <FadeSlideIn delay={80} style={styles.stretch}>
                    <Text style={styles.centerTitle}>Pásale el dispositivo al Jugador {s.imp.index + 1}</Text>
                    <Text style={styles.centerSub}>Mira tu carta en privado, sin que los demás vean.</Text>
                    <Text style={styles.warn}>⚠️ Los demás NO deben mirar</Text>
                </FadeSlideIn>
                <FadeSlideIn delay={160} style={styles.stretch}>
                    <Btn title="👀 VER MI CARTA" style={{ marginTop: 24 }} onPress={impReveal} />
                </FadeSlideIn>
            </View>
        </Screen>
    );
}

function CardPhase() {
    const s = useStore();
    const isImp = s.imp.isImpostor;
    return (
        <Screen>
            <View style={styles.center}>
                <PopIn style={[styles.card, isImp ? styles.cardBorderImp : styles.cardBorderWord]}>
                    <Text style={styles.cardOwner}>Jugador {s.imp.index + 1}</Text>
                    <Text style={styles.cardIcon}>{isImp ? '🕵️' : '🗝️'}</Text>
                    <Text style={[styles.cardWord, isImp && { color: colors.primaryLight }]}>
                        {isImp ? 'IMPOSTOR' : s.imp.word}
                    </Text>
                    <Text style={styles.cardMsg}>
                        {isImp
                            ? 'No conoces la palabra. Escucha las pistas y disimula. 😏'
                            : 'Tu palabra secreta. Da pistas sin decirla.'}
                    </Text>
                </PopIn>
                <Btn title="✅ LISTO, OCULTAR" style={{ marginTop: 24, alignSelf: 'stretch' }} onPress={impNext} />
            </View>
        </Screen>
    );
}

// ------------------------------ RONDA DE PISTAS ------------------------------
function CluesPhase() {
    const s = useStore();
    const order = s.imp.alive;
    return (
        <Screen>
            <ScrollView contentContainerStyle={styles.wrap} showsVerticalScrollIndicator={false}>
                <PopIn style={styles.hero}>
                    <Text style={styles.bigTitle}>🗣️ Ronda de pistas</Text>
                    <Text style={styles.tagline}>Por turnos, cada uno dice una pista sobre su personaje sin decir la palabra. ¡El impostor debe disimular!</Text>
                </PopIn>
                <FadeSlideIn delay={60} style={{ marginTop: 18 }}>
                    {order.map((idx, i) => (
                        <View key={idx} style={styles.orderRow}>
                            <View style={styles.orderNum}><Text style={styles.orderNumText}>{i + 1}</Text></View>
                            <Text style={styles.orderText}>Jugador {idx + 1}</Text>
                        </View>
                    ))}
                </FadeSlideIn>
                <Btn title="🗳️ IR A VOTAR" style={{ marginTop: 22 }} onPress={impGoVote} />
            </ScrollView>
        </Screen>
    );
}

// --------------------------------- VOTACIÓN ---------------------------------
function VotePhase() {
    const s = useStore();
    const options = s.imp.alive;
    return (
        <Screen>
            <ScrollView contentContainerStyle={styles.center} showsVerticalScrollIndicator={false}>
                <View style={styles.bigCircle}><Text style={styles.bigEmoji}>🗳️</Text></View>
                <Text style={styles.centerTitle}>Votación</Text>
                <Text style={styles.centerSub}>Quedan {options.length} jugadores. Elijan a quién expulsar.</Text>
                <View style={styles.voteGrid}>
                    {options.map((idx) => (
                        <Btn
                            key={idx}
                            title={`Jugador ${idx + 1}`}
                            variant="secondary"
                            style={styles.voteBtn}
                            onPress={() => impCastVote(idx)}
                        />
                    ))}
                </View>
            </ScrollView>
        </Screen>
    );
}

// -------------------------- RESULTADO DE LA VOTACIÓN -------------------------
function VoteResultPhase() {
    const s = useStore();
    const e = s.imp.lastElim;
    const title = e.wasImpostor ? '¡Era un impostor!' : 'No era el impostor…';
    let msg;
    if (e.wasImpostor) {
        msg = e.endReason === 'caught'
            ? '¡Cayó el último impostor! El grupo ganó. 🎉'
            : 'Todavía quedan impostores entre ustedes. 😏';
    } else {
        msg = e.endReason === 'escaped'
            ? 'Solo quedan 2 jugadores… ya no se puede descubrir al impostor.'
            : 'El impostor sigue camuflado. ¡Sigan dando pistas y discutan!';
    }
    return (
        <Screen>
            <ScrollView contentContainerStyle={styles.center} showsVerticalScrollIndicator={false}>
                <PopIn><Text style={styles.resultIcon}>{e.wasImpostor ? '🕵️' : '😇'}</Text></PopIn>
                <Text style={styles.centerSub}>Jugador {e.idx + 1} fue expulsado</Text>
                <Text style={styles.centerTitle}>{title}</Text>
                <Text style={styles.centerSub}>{msg}</Text>
                <Btn
                    title={e.endReason ? '👀 VER RESULTADO' : '🗣️ SEGUIR JUGANDO'}
                    style={{ marginTop: 24, alignSelf: 'stretch' }}
                    onPress={impVoteContinue}
                />
            </ScrollView>
        </Screen>
    );
}

// -------------------------------- RESULTADO ---------------------------------
function ResultPhase() {
    const s = useStore();
    const r = s.imp.result;
    return (
        <Screen>
            <ScrollView contentContainerStyle={styles.center} showsVerticalScrollIndicator={false}>
                <PopIn><Text style={styles.resultIcon}>{r.caught ? '🏆' : '🕵️'}</Text></PopIn>
                <Text style={styles.centerTitle}>{r.caught ? '¡Atrapaste al impostor!' : 'El impostor escapó…'}</Text>
                <Text style={styles.centerSub}>
                    {r.caught
                        ? 'El grupo descubrió a todos los impostores. ¡Gana el grupo! 🎉'
                        : 'Solo quedaron 2 jugadores y el impostor nunca fue descubierto. ¡Victoria del impostor! 😈'}
                </Text>
                <View style={styles.resultBox}>
                    <Text style={styles.resultLine}>
                        🕵️ Impostor{r.impostorNames.length > 1 ? 'es' : ''}: {r.impostorNames.join(', ')}
                    </Text>
                    <Text style={styles.resultLine}>
                        🗝️ La palabra era: <Text style={styles.resultWord}>{r.word}</Text>
                    </Text>
                </View>
                <View style={styles.resultBtns}>
                    <Btn title="🏠 Salir" variant="secondary" style={{ flex: 1 }} onPress={showHome} />
                    <Btn title="🔁 Otra ronda" style={{ flex: 1 }} onPress={impStart} />
                </View>
            </ScrollView>
        </Screen>
    );
}

const styles = StyleSheet.create({
    wrap: { padding: 16, paddingBottom: 40 },
    stretch: { alignSelf: 'stretch' },
    hero: { alignItems: 'center', marginTop: 14, marginBottom: 8 },
    bigTitle: { color: colors.primary, fontSize: 24, fontWeight: '900', letterSpacing: 2, textAlign: 'center' },
    tagline: { color: colors.textDim, fontSize: 13, textAlign: 'center', lineHeight: 20, marginTop: 10, paddingHorizontal: 6 },
    sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '900', marginTop: 18, marginBottom: 8 },

    stepperRow: { marginBottom: 18 },
    stepLabel: { color: colors.text, fontSize: 13, fontWeight: '800', marginBottom: 8 },
    stepper: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    stepBtn: {
        width: 42, height: 42, borderRadius: 12, backgroundColor: colors.panelLight,
        borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
    },
    stepBtnText: { color: colors.text, fontSize: 24, fontWeight: '900', lineHeight: 28 },
    stepValue: { color: colors.yellow, fontSize: 26, fontWeight: '900', minWidth: 44, textAlign: 'center' },
    stepperHint: { color: colors.textDim, fontSize: 11, marginTop: 8 },

    center: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 28 },
    bigCircle: {
        width: 128, height: 128, borderRadius: 64, backgroundColor: colors.panel,
        borderWidth: 3, borderColor: colors.borderLight, alignItems: 'center', justifyContent: 'center',
    },
    bigEmoji: { fontSize: 62 },
    centerTitle: { color: colors.text, fontSize: 22, fontWeight: '900', textAlign: 'center', marginTop: 16 },
    centerSub: { color: colors.textDim, fontSize: 15, textAlign: 'center', marginTop: 8, lineHeight: 21 },
    warn: { color: colors.yellow, fontSize: 13, fontWeight: '700', textAlign: 'center', marginTop: 14 },

    card: {
        alignSelf: 'stretch', borderRadius: 24, padding: 32, alignItems: 'center',
        backgroundColor: colors.panel, borderWidth: 3,
    },
    cardBorderWord: { borderColor: colors.yellow },
    cardBorderImp: { borderColor: colors.primary },
    cardOwner: { color: colors.textDim, fontSize: 12, fontWeight: '800', letterSpacing: 1.5, textTransform: 'uppercase' },
    cardIcon: { fontSize: 60, marginVertical: 12 },
    cardWord: { fontSize: 26, fontWeight: '900', textAlign: 'center', color: colors.yellow, marginBottom: 12 },
    cardMsg: { color: colors.textDim, fontSize: 14, textAlign: 'center', lineHeight: 20 },

    orderRow: {
        flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.panel,
        borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 16, marginBottom: 10,
    },
    orderNum: {
        width: 28, height: 28, borderRadius: 14, backgroundColor: colors.yellow,
        alignItems: 'center', justifyContent: 'center',
    },
    orderNumText: { color: '#3a2600', fontWeight: '900', fontSize: 14 },
    orderText: { color: colors.text, fontSize: 15, fontWeight: '800' },

    voteGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 22, alignSelf: 'stretch', justifyContent: 'center' },
    voteBtn: { minWidth: 140, flexGrow: 1 },

    resultIcon: { fontSize: 66 },
    resultBox: { alignSelf: 'stretch', marginTop: 20, backgroundColor: colors.panel, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 16, gap: 8 },
    resultLine: { color: colors.text, fontSize: 14, fontWeight: '600', textAlign: 'center' },
    resultWord: { color: colors.yellow, fontWeight: '900' },
    resultBtns: { flexDirection: 'row', gap: 10, marginTop: 22, alignSelf: 'stretch' },
});
