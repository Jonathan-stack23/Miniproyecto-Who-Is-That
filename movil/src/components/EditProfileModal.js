// Modal para modificar el perfil: nombre/usuario, contraseña y foto de perfil.
import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, Image, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Btn, Input, Card } from './UI';
import { colors } from '../theme';
import { useStore } from '../useStore';
import {
    closeEditProfile, saveProfile, setProfileUsername, pickPresetAvatar,
    pickAvatarFromDevice, avatarUri,
} from '../store';

// Muestra una imagen de avatar con respaldo de emoji si no carga.
function AvatarImg({ uri, size }) {
    const [err, setErr] = useState(false);
    if (!uri || err) return <Text style={{ fontSize: size * 0.5 }}>🎮</Text>;
    return (
        <Image
            source={{ uri }}
            style={{ width: size, height: size, borderRadius: size / 2 }}
            onError={() => setErr(true)}
        />
    );
}

// Contenido del formulario. Se monta solo cuando el modal está abierto, así
// los campos de contraseña se reinician en cada apertura.
function ProfileForm() {
    const s = useStore();
    const [passCur, setPassCur] = useState('');
    const [pass1, setPass1] = useState('');
    const [pass2, setPass2] = useState('');
    const [showAllAvatars, setShowAllAvatars] = useState(false);

    const preview = s.profileAvatarUri || avatarUri(s.profileAvatar);
    const pct = (n, total) => (total > 0 ? Math.round((n / total) * 100) + '%' : '0%');

    return (
        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <Text style={styles.title}>✏️ Modificar Perfil</Text>

            <View style={styles.previewWrap}>
                <View style={styles.preview}>
                    <AvatarImg key={preview || 'none'} uri={preview} size={84} />
                </View>
            </View>

            <Text style={styles.label}>🖼️ Foto de perfil</Text>
            <View style={[styles.presetsWrap, !showAllAvatars && styles.presetsCollapsed]}>
                <View style={styles.presets}>
                    {(s.avatarPresets || []).map((name) => {
                        const active = s.profileAvatar === name && !s.profileAvatarUri;
                        return (
                            <Pressable key={name} style={[styles.preset, active && styles.presetActive]} onPress={() => pickPresetAvatar(name)}>
                                <AvatarImg key={name} uri={avatarUri(name)} size={34} />
                            </Pressable>
                        );
                    })}
                </View>
                {!showAllAvatars ? (
                    <LinearGradient colors={['transparent', colors.panel]} style={styles.presetsFade} pointerEvents="none" />
                ) : null}
            </View>
            <Pressable style={styles.presetsToggle} onPress={() => setShowAllAvatars((v) => !v)} hitSlop={8}>
                <Text style={styles.presetsToggleText}>
                    {showAllAvatars ? '▲ Ver menos' : `▼ Ver todos los personajes (${(s.avatarPresets || []).length})`}
                </Text>
            </Pressable>
            <Btn title="📤 Subir desde mi dispositivo" variant="secondary" small onPress={pickAvatarFromDevice} />

            <View style={{ height: 14 }} />
            <Input
                label="👤 Usuario / Nombre"
                value={s.profileUsername}
                onChangeText={setProfileUsername}
                placeholder="Tu usuario"
                maxLength={20}
            />

            <Text style={styles.label}>📊 Estadísticas</Text>
            <View style={styles.stats}>
                <PStat num={s.stats.wins} label="🏆 Victorias" pct={pct(s.stats.wins, s.stats.games)} />
                <PStat num={s.stats.losses} label="💀 Derrotas" pct={pct(s.stats.losses, s.stats.games)} />
                <PStat num={s.stats.games} label="🎮 Partidas" />
            </View>

            <Input
                label="🔑 Contraseña actual"
                value={passCur}
                onChangeText={setPassCur}
                placeholder="Necesaria para cambiar la contraseña"
                secureTextEntry
                toggle
                maxLength={20}
            />
            <Input
                label="🔒 Nueva Contraseña (opcional)"
                value={pass1}
                onChangeText={setPass1}
                placeholder="Déjalo vacío para no cambiarla"
                secureTextEntry
                toggle
                maxLength={20}
            />
            <Input
                label="🔒 Confirmar Contraseña"
                value={pass2}
                onChangeText={setPass2}
                placeholder="Repite la nueva contraseña"
                secureTextEntry
                maxLength={20}
            />

            {s.profileMessage ? (
                <Text style={[styles.msg, s.profileMessage.type === 'error' ? styles.err : styles.ok]}>
                    {s.profileMessage.text}
                </Text>
            ) : null}

            <View style={styles.buttons}>
                <Btn title="Cancelar" variant="secondary" style={{ flex: 1 }} onPress={closeEditProfile} />
                <Btn
                    title={s.busy ? '...' : '💾 GUARDAR'}
                    disabled={s.busy}
                    style={{ flex: 1 }}
                    onPress={() => saveProfile(pass1, pass2, passCur)}
                />
            </View>
        </ScrollView>
    );
}

// Recuadro compacto de estadística (número + etiqueta + porcentaje opcional).
function PStat({ num, label, pct }) {
    return (
        <View style={styles.pstat}>
            <Text style={styles.pstatNum}>{num}</Text>
            <Text style={styles.pstatLabel}>{label}</Text>
            {pct ? <Text style={styles.pstatPct}>{pct}</Text> : null}
        </View>
    );
}

export default function EditProfileModal() {
    const s = useStore();
    if (!s.editProfileOpen) return null;
    return (
        <Modal visible transparent animationType="fade" onRequestClose={closeEditProfile}>
            <View style={styles.backdrop}>
                <Card style={styles.card}>
                    <ProfileForm />
                </Card>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', padding: 20 },
    card: { maxHeight: '90%' },
    title: { color: colors.text, fontSize: 18, fontWeight: '900', marginBottom: 12 },
    previewWrap: { alignItems: 'center', marginBottom: 14 },
    preview: {
        width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center',
        backgroundColor: colors.panelLight, borderWidth: 2, borderColor: colors.border, overflow: 'hidden',
    },
    label: { color: colors.textDim, fontSize: 12, fontWeight: '800', marginBottom: 8, letterSpacing: 0.3 },
    presetsWrap: { position: 'relative' },
    presetsCollapsed: { maxHeight: 108, overflow: 'hidden' },
    presetsFade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 46 },
    presetsToggle: { alignSelf: 'center', paddingVertical: 8, paddingHorizontal: 12, marginTop: 4, marginBottom: 8 },
    presetsToggleText: { color: colors.yellow, fontWeight: '800', fontSize: 13 },
    presets: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    preset: {
        width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center',
        backgroundColor: colors.panelLight, borderWidth: 1, borderColor: colors.border, overflow: 'hidden',
    },
    presetActive: { borderColor: colors.primary, borderWidth: 2 },
    stats: { flexDirection: 'row', gap: 8, marginBottom: 14 },
    pstat: {
        flex: 1, alignItems: 'center', gap: 2, paddingVertical: 7, paddingHorizontal: 4,
        borderRadius: 10, backgroundColor: colors.panelLight, borderWidth: 1, borderColor: colors.border,
    },
    pstatNum: { color: colors.text, fontSize: 16, fontWeight: '900' },
    pstatLabel: { color: colors.textDim, fontSize: 10, textAlign: 'center' },
    pstatPct: { color: colors.yellow, fontSize: 10, fontWeight: '800' },
    msg: { marginTop: 4, marginBottom: 6, fontSize: 13, fontWeight: '700' },
    err: { color: colors.primary },
    ok: { color: colors.success },
    buttons: { flexDirection: 'row', gap: 10, marginTop: 8 },
});
