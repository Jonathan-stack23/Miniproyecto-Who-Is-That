// Cliente de Supabase para React Native.
// Usa AsyncStorage para guardar la sesión y react-native-url-polyfill porque
// React Native no trae la clase URL completa que necesita el SDK.
import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// Mismo proyecto Supabase que usa la versión web del juego.
const SUPABASE_URL = 'https://uddmkrkzavaslzkehajf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_sDjtasB4KroMOdNRtFqZ-A_PUTAtE-p';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});
