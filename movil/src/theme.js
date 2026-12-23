// Paleta, degradados y estilos base del juego (React Native).

export const colors = {
    bg: '#0b1021',
    bgTop: '#161c3a',
    bgBottom: '#06080f',
    panel: '#171a33',
    panelLight: '#232849',
    primary: '#e63946',
    primaryLight: '#ff6b74',
    primaryDark: '#b3121f',
    accent: '#3a86ff',
    accentLight: '#6aa6ff',
    accentDark: '#2360c4',
    text: '#ffffff',
    textDim: '#9aa0bd',
    border: '#2b3057',
    borderLight: '#3c4272',
    success: '#2ec4a6',
    successDark: '#1f9e83',
    yellow: '#ffb703',
};

// Degradados reutilizables (para expo-linear-gradient).
export const gradients = {
    bg: [colors.bgTop, colors.bg, colors.bgBottom],
    primary: [colors.primaryLight, colors.primary, colors.primaryDark],
    accent: [colors.accentLight, colors.accent, colors.accentDark],
    success: [colors.success, colors.successDark],
    gold: ['#ffd166', '#ffb703', '#e08e00'],
    panel: [colors.panelLight, colors.panel],
    border: [colors.borderLight, colors.border],
};

// Sombra estándar para tarjetas y botones.
export const shadow = {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
};

// Color de fondo según el atributo "color" del personaje.
const charColorMap = {
    Rojo: '#e63946',
    Azul: '#3a86ff',
    Verde: '#2a9d8f',
    Amarillo: '#ffb703',
    Morado: '#9b5de5',
    Naranja: '#fb8500',
    'Marrón': '#8d6e63',
    Rosa: '#ff70a6',
    Blanco: '#f1faee',
    Negro: '#22223b',
    Gris: '#8d99ae',
};

// Devuelve el color de fondo de la tarjeta y si el texto debe ser oscuro.
export function charStyle(char) {
    const bg = charColorMap[char.color] || '#8d99ae';
    const dark = char.color === 'Blanco' || char.color === 'Amarillo';
    return { bg, text: dark ? '#1b1d33' : '#ffffff' };
}
