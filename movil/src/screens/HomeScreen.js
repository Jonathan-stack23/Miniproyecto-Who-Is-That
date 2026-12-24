// Pantalla Inicio: explica de qué trata el juego y da acceso a jugar.
import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Screen, Logo, Btn, Card, FadeSlideIn, PopIn } from '../components/UI';
import Navbar from '../components/Navbar';
import { colors } from '../theme';
import { useStore } from '../useStore';
import { showHome, showLobby, openImpostor, openEditProfile, doLogout } from '../store';
import { CATEGORY_META } from '../categories';

const STEPS = [
    { n: '1', title: 'Crea tu cuenta', text: 'Regístrate gratis y elige tu foto de perfil.' },
    { n: '2', title: 'Entra a una sala', text: 'Crea tu propia sala o únete a una con el código.' },
    { n: '3', title: 'Haz preguntas', text: 'Por turnos, pregunta para descartar candidatos del tablero.' },
    { n: '4', title: '¡Adivina!', text: 'Descubre el personaje secreto del rival para ganar.' },
];

export default function HomeScreen() {
    const s = useStore();
    const scrollRef = useRef(null);
    const howToY = useRef(0);

    const goHowTo = () => scrollRef.current?.scrollTo({ y: Math.max(howToY.current - 8, 0), animated: true });

    return (
        <Screen>
            <Navbar />
            <ScrollView ref={scrollRef} contentContainerStyle={styles.wrap} showsVerticalScrollIndicator={false}>
                {/* Hero */}
                <PopIn style={styles.hero}>
                    <Logo size={72} />
                    <Text style={styles.title}>SMASH BROS</Text>
                    <Text style={styles.subtitle}>¿ADIVINA QUIÉN?</Text>
                    <Text style={styles.tagline}>El clásico juego de deducción, ahora con tus personajes favoritos y partidas online.</Text>
                    <View style={styles.heroActions}>
                        <Btn title="🎮 JUGAR AHORA" style={{ flex: 1 }} onPress={showLobby} />
                        <Btn title="📖 Cómo se juega" variant="secondary" style={{ flex: 1 }} onPress={goHowTo} />
                    </View>
                </PopIn>

                {/* Bienvenida + estadísticas */}
                <FadeSlideIn delay={40}>
                    <Card style={styles.welcome}>
                        <Text style={styles.welcomeTitle}>¡Hola, {s.currentUser || 'Jugador'}! 👋</Text>
                        <Text style={styles.text}>¿Listo para una nueva partida? Reta a tus amigos en línea y demuestra quién deduce más rápido.</Text>
                        <View style={styles.statsRow}>
                            <MiniStat num={s.stats.games} label="Partidas" />
                            <MiniStat num={s.stats.wins} label="Victorias" />
                            <MiniStat num={s.stats.losses} label="Derrotas" />
                        </View>
                    </Card>
                </FadeSlideIn>

                {/* Categorías */}
                <FadeSlideIn delay={80}>
                    <Text style={styles.sectionTitle}>🎲 8 categorías para jugar</Text>
                    <View style={styles.cats}>
                        {CATEGORY_META.map((cat) => (
                            <View key={cat.id} style={styles.cat}>
                                <Text style={styles.catEmoji}>{cat.emoji}</Text>
                                <Text style={styles.catName}>{cat.name}</Text>
                                <Text style={styles.catDesc}>{cat.desc}</Text>
                            </View>
                        ))}
                    </View>
                </FadeSlideIn>

                {/* Qué es / qué incluye */}
                <FadeSlideIn delay={120}>
                    <Card style={styles.card}>
                        <Text style={styles.cardTitle}>🎯 ¿De qué trata?</Text>
                        <Text style={styles.text}>Cada jugador elige un personaje secreto y, por turnos, hace preguntas para ir descartando candidatos del tablero. El primero en adivinar el personaje del rival, gana la partida.</Text>
                    </Card>
                </FadeSlideIn>

                <FadeSlideIn delay={160}>
                    <Card style={styles.card}>
                        <Text style={styles.cardTitle}>✨ ¿Qué incluye?</Text>
                        <Text style={styles.bullet}>🎮 <Text style={styles.b}>Online 1v1 y 2v2</Text>: crea una sala o únete con el código.</Text>
                        <Text style={styles.bullet}>🎲 <Text style={styles.b}>8 categorías</Text>: videojuegos, anime, películas, animales, comidas, profesiones, lugares y vehículos.</Text>
                        <Text style={styles.bullet}>📊 <Text style={styles.b}>Estadísticas</Text>: guarda tus victorias, derrotas y partidas.</Text>
                        <Text style={styles.bullet}>🖼️ <Text style={styles.b}>Perfil personalizable</Text>: cambia tu nombre, contraseña y foto.</Text>
                    </Card>
                </FadeSlideIn>

                {/* El Impostor (juego local) */}
                <FadeSlideIn delay={180}>
                    <Text style={styles.sectionTitle}>🕵️ También puedes jugar a El Impostor</Text>
                    <Card style={styles.card}>
                        <Text style={styles.cardTitle}>🃏 Un mismo dispositivo para todos</Text>
                        <Text style={styles.text}>Reúnanse de 2 a 14 personas y pasen el celular. A uno le toca ser el impostor y no conocerá la palabra. Recorran la pantalla en privado, den pistas y voten para descubrirlo.</Text>
                        <Btn title="🕵️ JUGAR AL IMPOSTOR" style={{ marginTop: 14 }} onPress={openImpostor} />
                    </Card>
                </FadeSlideIn>

                {/* Cómo se juega */}
                <View onLayout={(e) => { howToY.current = e.nativeEvent.layout.y; }}>
                    <FadeSlideIn delay={200}>
                        <Text style={styles.sectionTitle}>📖 ¿Cómo se juega?</Text>
                        <View style={styles.steps}>
                            {STEPS.map((st) => (
                                <View key={st.n} style={styles.step}>
                                    <View style={styles.stepNum}><Text style={styles.stepNumText}>{st.n}</Text></View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.stepTitle}>{st.title}</Text>
                                        <Text style={styles.text}>{st.text}</Text>
                                    </View>
                                </View>
                            ))}
                        </View>
                    </FadeSlideIn>
                </View>

                <FadeSlideIn delay={240}>
                    <Btn title="🎮 EMPEZAR A ADIVINAR" style={styles.cta} onPress={showLobby} />
                </FadeSlideIn>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.footerBrand}>⚡ SMASH BROS</Text>
                    <Text style={styles.footerText}>¿Adivina Quién? con tus personajes favoritos. Juega online con amigos desde cualquier dispositivo.</Text>
                    <View style={styles.footerLinks}>
                        <FooterLink label="🏠 Inicio" onPress={showHome} />
                        <FooterLink label="🎮 Adivinar" onPress={showLobby} />
                        <FooterLink label="✏️ Editar perfil" onPress={openEditProfile} />
                        <FooterLink label="🚪 Cerrar sesión" onPress={doLogout} />
                    </View>
                    <Text style={styles.footerBottom}>© 2026 Smash Bros · ¿Adivina Quién? — Hecho con ❤️ para jugar con amigos.</Text>
                </View>
            </ScrollView>
        </Screen>
    );
}

function MiniStat({ num, label }) {
    return (
        <View style={styles.miniStat}>
            <Text style={styles.miniNum}>{num}</Text>
            <Text style={styles.miniLabel}>{label}</Text>
        </View>
    );
}

function FooterLink({ label, onPress }) {
    return (
        <Pressable style={styles.footerLink} onPress={onPress}>
            <Text style={styles.footerLinkText}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    wrap: { padding: 16, paddingBottom: 40 },
    hero: { alignItems: 'center', marginTop: 14, marginBottom: 6 },
    title: { color: colors.primary, fontSize: 28, fontWeight: '900', letterSpacing: 2, marginTop: 12 },
    subtitle: { color: colors.yellow, fontSize: 18, fontWeight: '900', letterSpacing: 3, marginTop: 2 },
    tagline: { color: colors.textDim, fontSize: 13, textAlign: 'center', lineHeight: 19, marginTop: 10, paddingHorizontal: 10 },
    heroActions: { flexDirection: 'row', gap: 10, marginTop: 16, alignSelf: 'stretch' },

    welcome: { marginTop: 16, backgroundColor: 'rgba(23,26,51,0.7)' },
    welcomeTitle: { color: colors.text, fontSize: 17, fontWeight: '900' },
    statsRow: { flexDirection: 'row', gap: 10, marginTop: 12 },
    miniStat: { flex: 1, backgroundColor: colors.panelLight, borderRadius: 12, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
    miniNum: { color: colors.text, fontSize: 20, fontWeight: '900' },
    miniLabel: { color: colors.textDim, fontSize: 10, marginTop: 2 },

    sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '900', marginTop: 20, marginBottom: 10 },
    cats: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    cat: { width: '48%', backgroundColor: colors.panel, borderRadius: 14, borderWidth: 1, borderColor: colors.border, padding: 12, alignItems: 'center' },
    catEmoji: { fontSize: 26 },
    catName: { color: colors.text, fontSize: 13, fontWeight: '800', marginTop: 6, textAlign: 'center' },
    catDesc: { color: colors.textDim, fontSize: 10, marginTop: 2, textAlign: 'center' },

    card: { marginTop: 14 },
    cardTitle: { color: colors.text, fontSize: 16, fontWeight: '900', marginBottom: 8 },
    text: { color: colors.textDim, fontSize: 13, lineHeight: 20 },
    bullet: { color: colors.textDim, fontSize: 13, lineHeight: 20, marginBottom: 6 },
    b: { color: colors.text, fontWeight: '800' },

    steps: { gap: 10 },
    step: { flexDirection: 'row', gap: 12, alignItems: 'flex-start', backgroundColor: colors.panel, borderRadius: 14, borderWidth: 1, borderColor: colors.border, padding: 12 },
    stepNum: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
    stepNumText: { color: '#fff', fontWeight: '900', fontSize: 14 },
    stepTitle: { color: colors.text, fontSize: 14, fontWeight: '800', marginBottom: 2 },

    cta: { marginTop: 20 },

    footer: { marginTop: 26, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 18 },
    footerBrand: { color: colors.primary, fontSize: 16, fontWeight: '900', letterSpacing: 1 },
    footerText: { color: colors.textDim, fontSize: 12, lineHeight: 18, marginTop: 8 },
    footerLinks: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
    footerLink: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: colors.border },
    footerLinkText: { color: colors.textDim, fontSize: 12, fontWeight: '700' },
    footerBottom: { color: colors.textDim, fontSize: 11, marginTop: 16, textAlign: 'center' },
});
