import { useSyncExternalStore } from 'react';
import { subscribe, getState } from './store';

// Hook que conecta React con el estado global del juego.
export function useStore() {
    return useSyncExternalStore(subscribe, getState, getState);
}
