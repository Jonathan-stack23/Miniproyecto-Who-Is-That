// Barra de navegación superior (Inicio / Adivinar) + menú desplegable de perfil.
import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Modal, StatusBar, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, shadow } from '../theme';
import { useStore } from '../useStore';
import { showHome, showLobby, openImpostor, openEditProfile, doLogout, avatarUri } from '../store';

// Avatar del navbar: muestra la foto si existe o un emoji de respaldo.
function NavAvatar({ uri }) {
    const [err, setErr] = useState(false);
    if (!uri || err) return <Text style={styles.avatar}>🎮</Text>;
    return <Image source={{ uri }} style={styles.avatarImg} onError={() => setErr(true)} />;
}

export default function Navbar() {
    const s = useStore();
    const [menuOpen, setMenuOpen] = useState(false);
    const active = s.screen;

    const pick = (fn) => { setMenuOpen(false); fn(); };

    return (
        <View style={styles.wrap}>
            <LinearGradient colors={gradients.panel} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.nav}>
                <View style={styles.rowTop}>
                    <Pressable style={styles.brand} onPress={() => pick(showHome)} hitSlop={6}>
                        <Text style={styles.logo}>⚡</Text>
                        <Text style={styles.title}>SMASH BROS</Text>
                    </Pressable>

                    <Pressable style={styles.profileBtn} onPress={() => setMenuOpen((v) => !v)} hitSlop={6}>
                        <NavAvatar key={s.avatar || 'emoji'} uri={avatarUri(s.avatar)} />
                        <Text style={styles.profileName} numberOfLines={1}>{s.currentUser || 'Usuario'}</Text>
                        <Text style={styles.caret}>{menuOpen ? '▴' : '▾'}</Text>
                    </Pressable>
                </View>

                <View style={styles.rowLinks}>
                    <Pressable style={[styles.link, active === 'home' && styles.linkActive]} onPress={() => pick(showHome)}>
                        <Text style={[styles.linkText, active === 'home' && styles.linkTextActive]}>🏠 Inicio</Text>
                    </Pressable>
                    <Pressable style={[styles.link, active === 'lobby' && styles.linkActive]} onPress={() => pick(showLobby)}>
                        <Text style={[styles.linkText, active === 'lobby' && styles.linkTextActive]}>🎮 Adivinar</Text>
                    </Pressable>
                    <Pressable style={[styles.link, active === 'impostor' && styles.linkActive]} onPress={() => pick(openImpostor)}>
                        <Text style={[styles.linkText, active === 'impostor' && styles.linkTextActive]}>🕵️ Impostor</Text>
                    </Pressable>
                </View>
            </LinearGradient>

            {/* Menú desplegable de perfil */}
            <Modal visible={menuOpen} transparent animationType="fade" onRequestClose={() => setMenuOpen(false)}>
                <Pressable style={styles.menuBackdrop} onPress={() => setMenuOpen(false)}>
                    <View style={[styles.menu, shadow]}>
                        <Pressable style={styles.menuItem} onPress={() => pick(openEditProfile)}>
                            <Text style={styles.menuText}>✏️ Modificar perfil</Text>
                        </Pressable>
                        <View style={styles.menuDivider} />
                        <Pressable style={styles.menuItem} onPress={() => pick(doLogout)}>
                            <Text style={[styles.menuText, styles.menuDanger]}>🚪 Cerrar sesión</Text>
                        </Pressable>
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: { paddingHorizontal: 12, paddingTop: 4 },
    nav: { borderRadius: 16, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 8 },
    rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    brand: { flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 },
    logo: { fontSize: 20 },
    title: { color: colors.primary, fontSize: 15, fontWeight: '900', letterSpacing: 1.5 },
    profileBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.panelLight, borderRadius: 20, paddingVertical: 5, paddingHorizontal: 10, maxWidth: 170 },
    avatar: { fontSize: 15 },
    avatarImg: { width: 22, height: 22, borderRadius: 11 },
    profileName: { color: colors.text, fontSize: 13, fontWeight: '800', flexShrink: 1 },
    caret: { color: colors.textDim, fontSize: 12, fontWeight: '900' },
    rowLinks: { flexDirection: 'row', gap: 8, marginTop: 8 },
    link: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.03)', borderWidth: 1, borderColor: 'transparent' },
    linkActive: { backgroundColor: 'rgba(230,57,70,0.15)', borderColor: colors.primary },
    linkText: { color: colors.textDim, fontSize: 13, fontWeight: '800' },
    linkTextActive: { color: colors.primaryLight },
    menuBackdrop: { flex: 1 },
    menu: { position: 'absolute', right: 16, top: (StatusBar.currentHeight || 0) + 52, minWidth: 200, backgroundColor: colors.panel, borderRadius: 14, borderWidth: 1, borderColor: colors.border, paddingVertical: 4 },
    menuItem: { paddingVertical: 13, paddingHorizontal: 16 },
    menuDivider: { height: 1, backgroundColor: colors.border, marginHorizontal: 10 },
    menuText: { color: colors.text, fontSize: 14, fontWeight: '700' },
    menuDanger: { color: colors.primaryLight },
});
