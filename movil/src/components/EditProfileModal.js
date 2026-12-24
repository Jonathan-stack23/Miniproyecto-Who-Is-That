// Modal para modificar el perfil: nombre/usuario, contraseña y foto de perfil.
import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, Image, Pressable } from 'react-native';
import { Btn, Input, Card } from './UI';
import { colors } from '../theme';
import { useStore } from '../useStore';
import {
    closeEditProfile, saveProfile, setProfileUsername, pickPresetAvatar,
    pickAvatarFromDevice, avatarUri, AVATAR_PRESETS,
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
    const [pass1, setPass1] = useState('');
    const [pass2, setPass2] = useState('');

    const preview = s.profileAvatarUri || avatarUri(s.profileAvatar);

    return (
        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <Text style={styles.title}>✏️ Modificar Perfil</Text>

            <View style={styles.previewWrap}>
                <View style={styles.preview}>
                    <AvatarImg key={preview || 'none'} uri={preview} size={84} />
                </View>
            </View>

            <Text style={styles.label}>🖼️ Foto de perfil</Text>
            <View style={styles.presets}>
                {AVATAR_PRESETS.map((n) => {
                    const val = 'preset:' + n;
                    const active = s.profileAvatar === val && !s.profileAvatarUri;
                    return (
                        <Pressable key={n} style={[styles.preset, active && styles.presetActive]} onPress={() => pickPresetAvatar(n)}>
                            <AvatarImg key={val} uri={avatarUri(val)} size={34} />
                        </Pressable>
                    );
                })}
            </View>
            <Btn title="📤 Subir desde mi dispositivo" variant="secondary" small onPress={pickAvatarFromDevice} />

            <View style={{ height: 14 }} />
            <Input
                label="👤 Usuario / Nombre"
                value={s.profileUsername}
                onChangeText={setProfileUsername}
                placeholder="Tu usuario"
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
                    onPress={() => saveProfile(pass1, pass2)}
                />
            </View>
        </ScrollView>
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
    presets: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
    preset: {
        width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center',
        backgroundColor: colors.panelLight, borderWidth: 1, borderColor: colors.border, overflow: 'hidden',
    },
    presetActive: { borderColor: colors.primary, borderWidth: 2 },
    msg: { marginTop: 4, marginBottom: 6, fontSize: 13, fontWeight: '700' },
    err: { color: colors.primary },
    ok: { color: colors.success },
    buttons: { flexDirection: 'row', gap: 10, marginTop: 8 },
});
