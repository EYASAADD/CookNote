import { createMMKV } from 'react-native-mmkv';
import { createJSONStorage, type StateStorage } from 'zustand/middleware';
import type { ThemeMode } from '@/types/theme';

const mmkv = createMMKV({ id: 'cooknote' });

const mmkvStateStorage: StateStorage = {
  getItem: name => mmkv.getString(name) ?? null,
  setItem: (name, value) => mmkv.set(name, value),
  removeItem: name => {
    mmkv.remove(name);
  },
};

/** Adaptateur MMKV utilisé par le middleware `persist` de chaque store. */
export function createPersistStorage<T>() {
  return createJSONStorage<T>(() => mmkvStateStorage);
}

const themeKey = (userId: string | null) => `theme:${userId ?? 'guest'}`;

export function readThemeMode(userId: string | null): ThemeMode | null {
  const value = mmkv.getString(themeKey(userId));
  return value === 'light' || value === 'dark' ? value : null;
}

export function writeThemeMode(userId: string | null, mode: ThemeMode): void {
  mmkv.set(themeKey(userId), mode);
}

/** Efface toutes les clés d'un utilisateur : elles finissent par « :<userId> ». */
export function removeUserData(userId: string): void {
  mmkv
    .getAllKeys()
    .filter(key => key.endsWith(`:${userId}`))
    .forEach(key => mmkv.remove(key));
}
