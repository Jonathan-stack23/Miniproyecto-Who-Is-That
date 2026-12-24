// Pantalla de paso: privacidad antes de elegir el personaje secreto.
import React, { useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Screen, Btn, FadeSlideIn, PopIn, Pulse } from '../components/UI';
import { colors } from '../theme';
import { useStore } from '../useStore';
import { dismissPass } from '../store';

export default function PassScreen() {
    const s = useStore();
    const p = s.passInfo;
    const [imgErr, setImgErr] = useState(false);
    return (
        <Screen>
            <View style={styles.wrap}>
                <PopIn>
                    <Pulse>
                        <View style={styles.avatarCircle}>
                            {p.avatarUri && !imgErr ? (
                                <Image
                                    source={{ uri: p.avatarUri }}
                                    style={styles.avatarImg}
                                    onError={() => setImgErr(true)}
                                />
                            ) : (
                                <Text style={styles.avatar}>{p.avatar}</Text>
                            )}
                        </View>
                    </Pulse>
                </PopIn>
                <FadeSlideIn delay={80} style={{ alignSelf: 'stretch' }}>
                    <Text style={styles.title}>{p.title}</Text>
                    <Text style={styles.subtitle}>{p.subtitle}</Text>
                    <Text style={styles.hint}>{p.hint}</Text>
                </FadeSlideIn>
                {p.showButton ? (
                    <FadeSlideIn delay={160} style={{ alignSelf: 'stretch' }}>
                        <Btn title="✅ SOY YO. CONTINUAR" onPress={dismissPass} style={{ marginTop: 24, alignSelf: 'stretch' }} />
                    </FadeSlideIn>
                ) : null}
            </View>
        </Screen>
    );
}

const styles = StyleSheet.create({
    wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28 },
    avatarCircle: {
        width: 128,
        height: 128,
        borderRadius: 64,
        backgroundColor: colors.panel,
        borderWidth: 3,
        borderColor: colors.borderLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatar: { fontSize: 64 },
    avatarImg: { width: 128, height: 128, borderRadius: 64 },
    title: { color: colors.text, fontSize: 22, fontWeight: '900', textAlign: 'center', marginTop: 14 },
    subtitle: { color: colors.textDim, fontSize: 15, textAlign: 'center', marginTop: 8 },
    hint: { color: colors.yellow, fontSize: 13, fontWeight: '700', textAlign: 'center', marginTop: 14 },
});
