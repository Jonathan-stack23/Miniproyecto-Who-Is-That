// Componentes básicos de interfaz reutilizables.
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, Pressable, TextInput, StyleSheet, StatusBar, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, shadow } from '../theme';

// ---------------------------------------------------------------------------
// ANIMACIONES (sutiles y de una sola vez para no cansar la vista)
// ---------------------------------------------------------------------------

// Aparece con fundido + un leve desplazamiento hacia arriba al montarse.
export function FadeSlideIn({ children, style, delay = 0, from = 16 }) {
    const v = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        Animated.timing(v, {
            toValue: 1,
            duration: 430,
            delay,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
        }).start();
    }, [v, delay]);
    return (
        <Animated.View
            style={[
                style,
                {
                    opacity: v,
                    transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [from, 0] }) }],
                },
            ]}
        >
            {children}
        </Animated.View>
    );
}

// Aparece con fundido + un pequeño "pop" de escala (para iconos/tarjetas).
export function PopIn({ children, style, delay = 0 }) {
    const v = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        Animated.spring(v, {
            toValue: 1,
            delay,
            friction: 6,
            tension: 70,
            useNativeDriver: true,
        }).start();
    }, [v, delay]);
    return (
        <Animated.View
            style={[
                style,
                {
                    opacity: v,
                    transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1] }) }],
                },
            ]}
        >
            {children}
        </Animated.View>
    );
}

// Pulso lento y suave en bucle (movimiento mínimo, sin distraer).
export function Pulse({ children, style, min = 1, max = 1.05, duration = 1900 }) {
    const v = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(v, { toValue: 1, duration, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
                Animated.timing(v, { toValue: 0, duration, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
            ])
        );
        loop.start();
        return () => loop.stop();
    }, [v, duration]);
    return (
        <Animated.View
            style={[
                style,
                { transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [min, max] }) }] },
            ]}
        >
            {children}
        </Animated.View>
    );
}

// Escala levemente cualquier contenido al pulsarlo (feedback táctil).
export function Tap({ children, onPress, style, disabled }) {
    const v = useRef(new Animated.Value(1)).current;
    const to = (value, duration) =>
        Animated.timing(v, { toValue: value, duration, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            onPressIn={() => to(0.97, 90)}
            onPressOut={() => to(1, 140)}
        >
            <Animated.View style={[style, { transform: [{ scale: v }] }]}>{children}</Animated.View>
        </Pressable>
    );
}

// Fondo degradado global de todas las pantallas.
export function Screen({ children, style }) {
    return (
        <LinearGradient colors={gradients.bg} start={{ x: 0, y: 0 }} end={{ x: 0.5, y: 1 }} style={styles.screen}>
            <View style={[styles.screenInner, { paddingTop: (StatusBar.currentHeight || 0) + 8 }, style]}>
                {children}
            </View>
        </LinearGradient>
    );
}

// Logo oficial del juego (icono cuadrado con esquinas redondeadas).
export function Logo({ size = 170, style }) {
    return (
        <Image
            source={require('../../assets/logo.png')}
            style={[{ width: size, height: size, borderRadius: size * 0.2 }, style]}
            resizeMode="cover"
        />
    );
}

const VARIANTS = {
    primary: { colors: gradients.primary, text: '#fff' },
    guess: { colors: gradients.accent, text: '#fff' },
    success: { colors: gradients.success, text: '#fff' },
    gold: { colors: gradients.gold, text: '#3a2600' },
    secondary: { colors: gradients.panel, text: colors.text, border: colors.borderLight },
};

export function Btn({ title, onPress, variant = 'primary', disabled, style, small }) {
    const v = VARIANTS[variant] || VARIANTS.primary;
    const radius = small ? 10 : 14;
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            style={({ pressed }) => [
                styles.btnWrap,
                shadow,
                {
                    borderRadius: radius,
                    opacity: disabled ? 0.4 : pressed ? 0.85 : 1,
                    transform: [{ scale: pressed ? 0.97 : 1 }],
                },
                style,
            ]}
        >
            <LinearGradient
                colors={v.colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                    styles.btnInner,
                    small && styles.btnSmall,
                    { borderRadius: radius, borderWidth: v.border ? 1 : 0, borderColor: v.border || 'transparent' },
                ]}
            >
                <Text style={[styles.btnText, { color: v.text }, small && { fontSize: 12 }]} numberOfLines={1}>{title}</Text>
            </LinearGradient>
        </Pressable>
    );
}

export function Input({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType, autoCapitalize, maxLength, toggle }) {
    const [focused, setFocused] = useState(false);
    const [hidden, setHidden] = useState(!!secureTextEntry);
    return (
        <View style={styles.field}>
            {label ? <Text style={styles.label}>{label}</Text> : null}
            <View style={styles.inputWrap}>
                <TextInput
                    style={[styles.input, focused && styles.inputFocused, toggle && styles.inputWithToggle]}
                    value={value}
                    onChangeText={onChangeText}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    placeholder={placeholder}
                    placeholderTextColor={colors.textDim}
                    secureTextEntry={toggle ? hidden : secureTextEntry}
                    keyboardType={keyboardType}
                    autoCapitalize={autoCapitalize || 'none'}
                    maxLength={maxLength}
                />
                {toggle ? (
                    <Pressable style={styles.toggleWrap} onPress={() => setHidden((h) => !h)} hitSlop={8}>
                        <Text style={styles.toggleIcon}>{hidden ? '👁️' : '🙈'}</Text>
                    </Pressable>
                ) : null}
            </View>
        </View>
    );
}

export function Card({ children, style, gradient }) {
    if (gradient) {
        return (
            <LinearGradient colors={gradients.panel} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.card, shadow, style]}>
                {children}
            </LinearGradient>
        );
    }
    return <View style={[styles.card, shadow, style]}>{children}</View>;
}

export function Title({ children, style }) {
    return <Text style={[styles.title, style]}>{children}</Text>;
}

export function Info({ children, style }) {
    return <Text style={[styles.info, style]}>{children}</Text>;
}

// Barra de sección con acento de color.
export function SectionTitle({ children, color = colors.primary, style }) {
    return (
        <View style={[styles.section, style]}>
            <View style={[styles.sectionBar, { backgroundColor: color }]} />
            <Text style={styles.sectionText}>{children}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1 },
    screenInner: { flex: 1 },
    btnWrap: { borderRadius: 14 },
    btnInner: {
        paddingVertical: 14,
        paddingHorizontal: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnSmall: { paddingVertical: 9, paddingHorizontal: 12 },
    btnText: { color: '#fff', fontWeight: '900', fontSize: 14, letterSpacing: 0.4 },
    field: { marginBottom: 12 },
    label: { color: colors.textDim, fontSize: 12, fontWeight: '800', marginBottom: 6, letterSpacing: 0.3 },
    inputWrap: { position: 'relative', justifyContent: 'center' },
    input: {
        backgroundColor: colors.bg,
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: 12,
        color: colors.text,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
    },
    inputFocused: { borderColor: colors.accent, backgroundColor: colors.panel },
    inputWithToggle: { paddingRight: 46 },
    toggleWrap: {
        position: 'absolute',
        right: 6,
        top: 0,
        bottom: 0,
        justifyContent: 'center',
        paddingHorizontal: 8,
    },
    toggleIcon: { fontSize: 18 },
    card: {
        backgroundColor: colors.panel,
        borderRadius: 18,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.border,
    },
    title: { color: colors.text, fontSize: 20, fontWeight: '900' },
    info: { color: colors.textDim, fontSize: 13, lineHeight: 18 },
    section: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 16, marginBottom: 10 },
    sectionBar: { width: 4, height: 18, borderRadius: 2 },
    sectionText: { color: colors.text, fontSize: 16, fontWeight: '900', letterSpacing: 0.3 },
});
