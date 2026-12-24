// Footer global: se muestra en Inicio, Adivinar y el setup del Impostor.
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors } from '../theme';
import { showHome, showLobby, openImpostor, openEditProfile, doLogout } from '../store';

export default function AppFooter() {
    return (
        <View style={styles.footer}>
            <Text style={styles.footerBrand}>⚡ SMASH BROS</Text>
            <Text style={styles.footerText}>¿Adivina Quién? y El Impostor con tus personajes favoritos. Juega online con amigos o en un mismo dispositivo.</Text>
            <View style={styles.footerLinks}>
                <FooterLink label="🏠 Inicio" onPress={showHome} />
                <FooterLink label="🎮 Adivinar" onPress={showLobby} />
                <FooterLink label="🕵️ Impostor" onPress={openImpostor} />
                <FooterLink label="✏️ Editar perfil" onPress={openEditProfile} />
                <FooterLink label="🚪 Cerrar sesión" onPress={doLogout} />
            </View>
            <Text style={styles.footerBottom}>© 2026 Smash Bros · ¿Adivina Quién? y El Impostor — Hecho con ❤️ para jugar con amigos.</Text>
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
    footer: { marginTop: 26, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 18 },
    footerBrand: { color: colors.primary, fontSize: 16, fontWeight: '900', letterSpacing: 1 },
    footerText: { color: colors.textDim, fontSize: 12, lineHeight: 18, marginTop: 8 },
    footerLinks: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
    footerLink: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: colors.border },
    footerLinkText: { color: colors.textDim, fontSize: 12, fontWeight: '700' },
    footerBottom: { color: colors.textDim, fontSize: 11, marginTop: 16, textAlign: 'center' },
});
