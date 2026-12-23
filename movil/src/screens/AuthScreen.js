// Pantalla 0: Inicio de sesión / Registro.
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Screen, Logo, Btn, Input, Card, FadeSlideIn, PopIn } from '../components/UI';
import { colors } from '../theme';
import { useStore } from '../useStore';
import { switchAuthTab, doLogin, doRegister } from '../store';

export default function AuthScreen() {
    const s = useStore();
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPass, setLoginPass] = useState('');
    const [regUser, setRegUser] = useState('');
    const [regEmail, setRegEmail] = useState('');
    const [regPass, setRegPass] = useState('');
    const [regPass2, setRegPass2] = useState('');

    return (
        <Screen>
            <ScrollView contentContainerStyle={styles.wrap} keyboardShouldPersistTaps="handled">
                <PopIn style={styles.logo}>
                    <Logo size={158} />
                    <Text style={styles.tagline}>EDICIÓN DE TORNEO</Text>
                </PopIn>

                <FadeSlideIn delay={60}>
                    <View style={styles.tabs}>
                        <Btn title="INICIAR SESIÓN" variant={s.authTab === 'login' ? 'primary' : 'secondary'} style={styles.tab} onPress={() => switchAuthTab('login')} small />
                        <Btn title="REGISTRARSE" variant={s.authTab === 'register' ? 'primary' : 'secondary'} style={styles.tab} onPress={() => switchAuthTab('register')} small />
                    </View>
                </FadeSlideIn>

                <FadeSlideIn delay={110}>
                {s.authTab === 'login' ? (
                    <Card>
                        <Text style={styles.cardTitle}>🔐 Iniciar Sesión</Text>
                        <Input label="📧 Email" value={loginEmail} onChangeText={setLoginEmail} placeholder="tu@email.com" keyboardType="email-address" />
                        <Input label="🔒 Contraseña" value={loginPass} onChangeText={setLoginPass} placeholder="Tu contraseña" secureTextEntry maxLength={20} />
                        <Btn title={s.busy ? '...' : '🚀 ENTRAR'} disabled={s.busy} onPress={() => doLogin(loginEmail, loginPass)} />
                        {s.authMessage ? <Text style={[styles.msg, s.authMessage.type === 'error' ? styles.err : styles.ok]}>{s.authMessage.text}</Text> : null}
                    </Card>
                ) : (
                    <Card>
                        <Text style={styles.cardTitle}>📝 Crear Cuenta</Text>
                        <Input label="👤 Usuario" value={regUser} onChangeText={setRegUser} placeholder="Elige un usuario" autoCapitalize="none" maxLength={20} />
                        <Input label="📧 Email" value={regEmail} onChangeText={setRegEmail} placeholder="tu@email.com" keyboardType="email-address" />
                        <Input label="🔒 Contraseña" value={regPass} onChangeText={setRegPass} placeholder="Mínimo 8 caracteres" secureTextEntry maxLength={20} />
                        <Input label="🔒 Confirmar Contraseña" value={regPass2} onChangeText={setRegPass2} placeholder="Repite la contraseña" secureTextEntry maxLength={20} />
                        <Btn title={s.busy ? '...' : '✅ CREAR CUENTA'} disabled={s.busy} onPress={() => doRegister(regUser, regEmail, regPass, regPass2)} />
                        {s.regMessage ? <Text style={[styles.msg, s.regMessage.type === 'error' ? styles.err : styles.ok]}>{s.regMessage.text}</Text> : null}
                    </Card>
                )}
                </FadeSlideIn>
            </ScrollView>
        </Screen>
    );
}

const styles = StyleSheet.create({
    wrap: { padding: 18, paddingBottom: 40 },
    logo: { alignItems: 'center', marginVertical: 16 },
    tagline: { color: colors.primary, fontSize: 12, fontWeight: '900', letterSpacing: 4, marginTop: 12 },
    tabs: { flexDirection: 'row', gap: 8, marginBottom: 14 },
    tab: { flex: 1 },
    cardTitle: { color: colors.text, fontSize: 17, fontWeight: '800', marginBottom: 12 },
    msg: { marginTop: 10, fontSize: 13, fontWeight: '700' },
    err: { color: colors.primary },
    ok: { color: colors.success },
});
