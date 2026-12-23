// Pantalla de configuración de partida LOCAL (mismo dispositivo).
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Screen, Logo, Btn, Input, Card, SectionTitle, FadeSlideIn, PopIn } from '../components/UI';
import { CategoryPicker } from '../components/CategoryPicker';
import { colors } from '../theme';
import { useStore } from '../useStore';
import { startSetup, goToLobby, setCategory } from '../store';

export default function WelcomeScreen() {
    const s = useStore();
    const is2v2 = s.mode === '2v2';

    const [p1, setP1] = useState('');
    const [p2, setP2] = useState('');
    const [p3, setP3] = useState('');
    const [p4, setP4] = useState('');

    useEffect(() => {
        const g = s.game || {};
        setP1(g.p1Name || s.currentUser || 'Jugador 1');
        setP2(g.p2Name || 'Jugador 2');
        setP3(g.p3Name || 'Jugador 3');
        setP4(g.p4Name || 'Jugador 4');
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <Screen>
            <ScrollView contentContainerStyle={styles.wrap} keyboardShouldPersistTaps="handled">
                <PopIn style={styles.logo}>
                    <Logo size={128} />
                    <Text style={styles.tag}>{is2v2 ? '🛡️⚔️🛡️ MODO 2v2' : '⚔️ MODO 1v1'}</Text>
                </PopIn>

                <FadeSlideIn delay={60}>
                    <SectionTitle color={colors.yellow} style={{ marginTop: 4 }}>🧩 Categoría</SectionTitle>
                    <CategoryPicker
                        categories={s.categories}
                        value={s.category}
                        onSelect={setCategory}
                        hint="Elige la temática de los personajes del tablero."
                    />
                </FadeSlideIn>

                <FadeSlideIn delay={120}>
                    <Card>
                        <Text style={styles.cardTitle}>{is2v2 ? '🛡️ Configurar Partida 2v2' : '⚔️ Configurar Partida 1v1'}</Text>
                        {is2v2 ? (
                            <>
                                <Text style={[styles.teamLabel, { color: colors.accent }]}>🔵 EQUIPO AZUL</Text>
                                <Input label="👤 Jugador 1" value={p1} onChangeText={setP1} placeholder="Jugador 1" maxLength={15} />
                                <Input label="👤 Jugador 2" value={p2} onChangeText={setP2} placeholder="Jugador 2" maxLength={15} />
                                <Text style={[styles.teamLabel, { color: colors.primary }]}>🔴 EQUIPO ROJO</Text>
                                <Input label="👤 Jugador 3" value={p3} onChangeText={setP3} placeholder="Jugador 3" maxLength={15} />
                                <Input label="👤 Jugador 4" value={p4} onChangeText={setP4} placeholder="Jugador 4" maxLength={15} />
                            </>
                        ) : (
                            <>
                                <Input label="👤 Jugador 1 (🔵 Azul)" value={p1} onChangeText={setP1} placeholder="Jugador 1" maxLength={15} />
                                <Input label="👤 Jugador 2 (🔴 Rojo)" value={p2} onChangeText={setP2} placeholder="Jugador 2" maxLength={15} />
                            </>
                        )}
                        <Btn title="🚀 EMPEZAR PARTIDA" onPress={() => startSetup({ p1, p2, p3, p4 })} />
                    </Card>
                </FadeSlideIn>

                <FadeSlideIn delay={180}>
                    <Btn title="🏠 VOLVER AL LOBBY" variant="secondary" style={{ marginTop: 12 }} onPress={goToLobby} />
                    <Text style={styles.hint}>💡 Pregúntense presencialmente · Eliminen personajes manualmente · ¡Adivina primero y gana!</Text>
                </FadeSlideIn>
            </ScrollView>
        </Screen>
    );
}

const styles = StyleSheet.create({
    wrap: { padding: 18, paddingBottom: 40 },
    logo: { alignItems: 'center', marginVertical: 14 },
    tag: { color: colors.yellow, marginTop: 10, fontWeight: '900', letterSpacing: 1 },
    cardTitle: { color: colors.text, fontSize: 17, fontWeight: '800', marginBottom: 12 },
    teamLabel: { fontWeight: '800', fontSize: 13, marginTop: 6, marginBottom: 8 },
    hint: { color: colors.textDim, fontSize: 12, textAlign: 'center', marginTop: 14, lineHeight: 17 },
});
