// Pantalla Inicio: explica de qué trata el juego y da acceso a jugar.
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Screen, Logo, Btn, Card, FadeSlideIn, PopIn } from '../components/UI';
import Navbar from '../components/Navbar';
import { colors } from '../theme';
import { showLobby } from '../store';

export default function HomeScreen() {
    return (
        <Screen>
            <Navbar />
            <ScrollView contentContainerStyle={styles.wrap}>
                <PopIn style={styles.hero}>
                    <Logo size={64} />
                    <Text style={styles.title}>SMASH BROS</Text>
                    <Text style={styles.subtitle}>¿ADIVINA QUIÉN?</Text>
                    <Text style={styles.tagline}>El clásico juego de deducción, ahora con tus personajes favoritos y partidas online.</Text>
                </PopIn>

                <FadeSlideIn delay={40}>
                    <Card style={styles.card}>
                        <Text style={styles.cardTitle}>🎯 ¿De qué trata?</Text>
                        <Text style={styles.text}>Cada jugador elige un personaje secreto y, por turnos, hace preguntas para ir descartando candidatos del tablero. El primero en adivinar el personaje del rival, gana.</Text>
                    </Card>
                </FadeSlideIn>

                <FadeSlideIn delay={90}>
                    <Card style={styles.card}>
                        <Text style={styles.cardTitle}>✨ ¿Qué incluye?</Text>
                        <Text style={styles.bullet}>🎮 <Text style={styles.b}>Online 1v1 y 2v2</Text>: crea una sala o únete con el código.</Text>
                        <Text style={styles.bullet}>🎲 <Text style={styles.b}>8 categorías</Text>: videojuegos, anime, películas, animales, comidas, profesiones, lugares y vehículos.</Text>
                        <Text style={styles.bullet}>📊 <Text style={styles.b}>Estadísticas</Text>: guarda tus victorias, derrotas y partidas.</Text>
                        <Text style={styles.bullet}>🔐 <Text style={styles.b}>Cuentas</Text>: registro y recuperación de contraseña.</Text>
                    </Card>
                </FadeSlideIn>

                <FadeSlideIn delay={140}>
                    <Btn title="🎮 EMPEZAR A ADIVINAR" onPress={showLobby} />
                </FadeSlideIn>
            </ScrollView>
        </Screen>
    );
}

const styles = StyleSheet.create({
    wrap: { padding: 16, paddingBottom: 40 },
    hero: { alignItems: 'center', marginTop: 18, marginBottom: 6 },
    title: { color: colors.primary, fontSize: 28, fontWeight: '900', letterSpacing: 2, marginTop: 12 },
    subtitle: { color: colors.yellow, fontSize: 18, fontWeight: '900', letterSpacing: 3, marginTop: 2 },
    tagline: { color: colors.textDim, fontSize: 13, textAlign: 'center', lineHeight: 19, marginTop: 10, paddingHorizontal: 10 },
    card: { marginTop: 14 },
    cardTitle: { color: colors.text, fontSize: 16, fontWeight: '900', marginBottom: 8 },
    text: { color: colors.textDim, fontSize: 13, lineHeight: 20 },
    bullet: { color: colors.textDim, fontSize: 13, lineHeight: 20, marginBottom: 6 },
    b: { color: colors.text, fontWeight: '800' },
});
