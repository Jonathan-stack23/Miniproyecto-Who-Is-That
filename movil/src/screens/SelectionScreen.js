// Pantalla de selección del personaje secreto.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Screen, Btn, SectionTitle, FadeSlideIn } from '../components/UI';
import { CharacterGrid } from '../components/Board';
import { colors } from '../theme';
import { useStore } from '../useStore';
import { pickSecret, cancelAndBack } from '../store';

export default function SelectionScreen() {
    const s = useStore();
    return (
        <Screen>
            <FadeSlideIn delay={40} style={styles.header}>
                <SectionTitle color={colors.accent} style={{ marginTop: 0, marginBottom: 6 }}>{s.selectionTitle}</SectionTitle>
                <Text style={styles.info}>{s.selectionInfo}</Text>
                <Text style={styles.count}>Personajes disponibles: {s.selCount}</Text>
            </FadeSlideIn>
            <CharacterGrid
                data={s.characters}
                markedMap={null}
                eliminatedSet={null}
                onPressCard={(name) => pickSecret(name)}
            />
            <FadeSlideIn delay={120} style={styles.footer}>
                <Btn title="← Cancelar" variant="secondary" onPress={cancelAndBack} />
            </FadeSlideIn>
        </Screen>
    );
}

const styles = StyleSheet.create({
    header: { paddingHorizontal: 14, paddingTop: 6, paddingBottom: 8 },
    info: { color: colors.textDim, fontSize: 12, marginTop: 4, lineHeight: 16 },
    count: { color: colors.accent, fontSize: 12, fontWeight: '700', marginTop: 6 },
    footer: { padding: 12, borderTopWidth: 1, borderTopColor: colors.border },
});
