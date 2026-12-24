// Raíz de la aplicación: elige la pantalla según el estado del juego.
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, BackHandler } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { useStore } from './src/useStore';
import { checkExistingSession, goToLobby, rematch, getCharByName, handleBack } from './src/store';
import { colors } from './src/theme';
import { Btn, Card, PopIn } from './src/components/UI';

import AuthScreen from './src/screens/AuthScreen';
import HomeScreen from './src/screens/HomeScreen';
import LobbyScreen from './src/screens/LobbyScreen';
import WaitingRoomScreen from './src/screens/WaitingRoomScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import PassScreen from './src/screens/PassScreen';
import SelectionScreen from './src/screens/SelectionScreen';
import GameScreen from './src/screens/GameScreen';
import ImpostorScreen from './src/screens/ImpostorScreen';
import EditProfileModal from './src/components/EditProfileModal';

function CurrentScreen({ screen }) {
    switch (screen) {
        case 'auth': return <AuthScreen />;
        case 'home': return <HomeScreen />;
        case 'lobby': return <LobbyScreen />;
        case 'waiting': return <WaitingRoomScreen />;
        case 'welcome': return <WelcomeScreen />;
        case 'pass': return <PassScreen />;
        case 'selection': return <SelectionScreen />;
        case 'game': return <GameScreen />;
        case 'impostor': return <ImpostorScreen />;
        default: return <AuthScreen />;
    }
}

function EndModal() {
    const s = useStore();
    const info = s.endInfo;
    if (!info) return null;
    const is2v2 = info.mode === '2v2';
    const blue = is2v2 ? info.entries.filter((e) => e.team === 'blue') : info.entries;
    const red = is2v2 ? info.entries.filter((e) => e.team === 'red') : [];

    return (
        <Modal visible={s.endOpen} transparent animationType="fade" onRequestClose={goToLobby}>
            <View style={styles.backdrop}>
                <Card gradient style={styles.endCard}>
                    <ScrollView contentContainerStyle={{ alignItems: 'center' }}>
                        <PopIn><Text style={styles.endIcon}>🏆</Text></PopIn>
                        <Text style={styles.endTitle}>{info.title}</Text>
                        <Text style={styles.endSubtitle}>{info.subtitle}</Text>

                        {is2v2 ? (
                            <>
                                <Text style={[styles.teamHdr, { color: colors.accent }]}>🔵 EQUIPO AZUL</Text>
                                <EntryRow entries={blue} />
                                <Text style={[styles.teamHdr, { color: colors.primary }]}>🔴 EQUIPO ROJO</Text>
                                <EntryRow entries={red} />
                            </>
                        ) : (
                            <EntryRow entries={info.entries} />
                        )}

                        <View style={styles.statsBox}>
                            {info.stats.map((r, i) => (
                                <View key={i} style={styles.statRow}>
                                    <Text style={styles.statLabel}>{r.label}</Text>
                                    <Text style={styles.statValue}>{r.value}</Text>
                                </View>
                            ))}
                        </View>

                        <View style={styles.endButtons}>
                            <Btn title="🏠 LOBBY" variant="secondary" style={{ flex: 1 }} onPress={goToLobby} />
                            <Btn title="🔄 REVANCHA" style={{ flex: 1 }} onPress={rematch} />
                        </View>
                    </ScrollView>
                </Card>
            </View>
        </Modal>
    );
}

function EntryRow({ entries }) {
    return (
        <View style={styles.entriesRow}>
            {entries.map((e) => {
                const char = getCharByName(e.secret);
                return (
                    <View key={e.slot} style={styles.entry}>
                        <Text style={styles.entryEmoji}>{char ? char.emoji : '❓'}</Text>
                        <Text style={styles.entryName}>{e.secret || '—'}</Text>
                        <Text style={styles.entryOwner}>{e.name}</Text>
                    </View>
                );
            })}
        </View>
    );
}

export default function App() {
    const s = useStore();

    useEffect(() => {
        checkExistingSession();
    }, []);

    // Botón físico "atrás" de Android: navega a la pantalla anterior en lugar
    // de cerrar la aplicación.
    useEffect(() => {
        const sub = BackHandler.addEventListener('hardwareBackPress', handleBack);
        return () => sub.remove();
    }, []);

    return (
        <View style={styles.root}>
            <StatusBar style="light" />
            <CurrentScreen screen={s.screen} />
            <EndModal />
            <EditProfileModal />
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg },
    backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'center', padding: 16 },
    endCard: { maxHeight: '90%' },
    endIcon: { fontSize: 46 },
    endTitle: { color: colors.text, fontSize: 20, fontWeight: '900', textAlign: 'center', marginTop: 4 },
    endSubtitle: { color: colors.textDim, fontSize: 13, textAlign: 'center', marginTop: 6, marginBottom: 10 },
    teamHdr: { fontWeight: '900', fontSize: 13, marginTop: 10, marginBottom: 6, alignSelf: 'flex-start' },
    entriesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
    entry: { alignItems: 'center', backgroundColor: colors.panelLight, borderRadius: 10, padding: 8, minWidth: 84 },
    entryEmoji: { fontSize: 26 },
    entryName: { color: colors.text, fontSize: 11, fontWeight: '800', marginTop: 2, textAlign: 'center' },
    entryOwner: { color: colors.textDim, fontSize: 10, marginTop: 1 },
    statsBox: { alignSelf: 'stretch', marginTop: 14, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 },
    statRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
    statLabel: { color: colors.textDim, fontSize: 12 },
    statValue: { color: colors.text, fontSize: 12, fontWeight: '800' },
    endButtons: { flexDirection: 'row', gap: 10, marginTop: 16, alignSelf: 'stretch' },
});
