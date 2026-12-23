// Tarjetas de personaje y tablero reutilizable (selección y juego).
import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { colors, charStyle } from '../theme';

const GAP = 7;
const PADDING = 12;
const COLS = 4;

export function CharacterCard({ char, eliminated, marked, onPress, width }) {
    const cs = charStyle(char);
    const borderColor = marked === 'self' ? colors.primary : marked === 'partner' ? colors.yellow : colors.border;
    const borderWidth = marked ? 3 : 1;

    return (
        <Pressable
            onPress={onPress}
            disabled={!onPress}
            style={[
                styles.card,
                {
                    width,
                    backgroundColor: cs.bg,
                    borderColor,
                    borderWidth,
                    opacity: eliminated ? 0.22 : 1,
                },
            ]}
        >
            <Text style={[styles.emoji, { color: cs.text }]} numberOfLines={1}>{char.emoji}</Text>
            <View style={styles.nameBar}>
                <Text style={styles.name} numberOfLines={2}>{char.name}</Text>
            </View>
            {eliminated ? (
                <View style={styles.elimBadge}><Text style={styles.elimBadgeText}>✕</Text></View>
            ) : null}
            {marked === 'self' ? (
                <View style={[styles.cornerBadge, styles.selfBadge]}><Text style={styles.badgeText}>⛔</Text></View>
            ) : null}
            {marked === 'partner' ? (
                <View style={[styles.cornerBadge, styles.partnerBadge]}><Text style={styles.badgeText}>👥</Text></View>
            ) : null}
        </Pressable>
    );
}

// Tablero completo. markedMap: { [charName]: 'self' | 'partner' }
export function CharacterGrid({ data, eliminatedSet, markedMap, onPressCard, scrollEnabled = true }) {
    const screenW = Dimensions.get('window').width;
    const width = Math.floor((screenW - PADDING * 2 - GAP * (COLS - 1)) / COLS);

    const content = (
        <View style={styles.grid}>
            {data.map((c) => {
                const eliminated = eliminatedSet ? eliminatedSet.has(c.name) : false;
                return (
                    <CharacterCard
                        key={c.name}
                        char={c}
                        width={width}
                        eliminated={eliminated}
                        marked={markedMap ? markedMap[c.name] : null}
                        onPress={onPressCard ? () => onPressCard(c.name) : undefined}
                    />
                );
            })}
        </View>
    );

    if (!scrollEnabled) return content;
    return (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            {content}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: GAP,
        paddingHorizontal: PADDING,
        paddingBottom: 24,
    },
    scrollContent: { paddingTop: 4 },
    card: {
        height: 80,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 4,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 3,
    },
    emoji: { fontSize: 27 },
    nameBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.38)',
        paddingVertical: 2,
        paddingHorizontal: 2,
    },
    name: { fontSize: 9, fontWeight: '800', textAlign: 'center', lineHeight: 11, color: '#fff' },
    elimBadge: {
        position: 'absolute',
        top: 0, right: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        borderBottomLeftRadius: 8,
        paddingHorizontal: 5,
    },
    elimBadgeText: { color: '#fff', fontSize: 12, fontWeight: '900' },
    cornerBadge: { position: 'absolute', top: 2, left: 2, paddingHorizontal: 1 },
    selfBadge: {},
    partnerBadge: {},
    badgeText: { fontSize: 12 },
});
