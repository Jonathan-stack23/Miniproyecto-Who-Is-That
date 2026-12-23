// Selector de categoría (temática del tablero). Se elige ANTES de iniciar la
// partida. En modo local es libre; en salas online el anfitrión la define para
// todos (por eso el prop "disabled" para los invitados).
import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { colors, shadow } from '../theme';
import { Tap } from './UI';

const CAT_COLORS = {
    smash: colors.primary,
    anime: colors.accent,
    peliculas: colors.yellow,
    animales: colors.success,
    comidas: '#fb8500',
    profesiones: '#9b5de5',
    lugares: '#00b4d8',
    vehiculos: '#ff70a6',
};

export function CategoryChip({ cat, active, onPress, disabled }) {
    const accent = CAT_COLORS[cat.id] || colors.accent;
    return (
        <Tap onPress={disabled ? undefined : onPress} disabled={disabled} style={{ opacity: disabled && !active ? 0.55 : 1 }}>
            <View
                style={[
                    styles.chip,
                    shadow,
                    {
                        borderColor: active ? accent : colors.border,
                        backgroundColor: active ? accent + '22' : colors.panel,
                    },
                ]}
            >
                <Text style={styles.chipEmoji}>{cat.emoji}</Text>
                <Text style={[styles.chipName, active && { color: accent }]} numberOfLines={1}>{cat.name}</Text>
                <Text style={styles.chipCount}>{cat.count}</Text>
                {active ? <View style={[styles.check, { backgroundColor: accent }]}><Text style={styles.checkText}>✓</Text></View> : null}
            </View>
        </Tap>
    );
}

// Lista horizontal con todas las categorías disponibles.
export function CategoryPicker({ categories, value, onSelect, disabled, hint }) {
    return (
        <View>
            {hint ? <Text style={styles.hint}>{hint}</Text> : null}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
                {categories.map((cat) => (
                    <CategoryChip
                        key={cat.id}
                        cat={cat}
                        active={cat.id === value}
                        disabled={disabled}
                        onPress={() => onSelect(cat.id)}
                    />
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    row: { gap: 10, paddingVertical: 4, paddingHorizontal: 2 },
    chip: {
        minWidth: 104,
        borderRadius: 14,
        borderWidth: 2,
        paddingVertical: 10,
        paddingHorizontal: 12,
        alignItems: 'center',
    },
    chipEmoji: { fontSize: 24 },
    chipName: { color: colors.text, fontWeight: '800', fontSize: 12, marginTop: 4 },
    chipCount: { color: colors.textDim, fontSize: 10, marginTop: 2, fontWeight: '700' },
    check: { position: 'absolute', top: 6, right: 6, width: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
    checkText: { color: '#fff', fontSize: 10, fontWeight: '900' },
    hint: { color: colors.textDim, fontSize: 12, marginBottom: 8 },
});
