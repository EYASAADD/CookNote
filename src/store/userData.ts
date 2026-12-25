import type { StoreApi } from 'zustand';
import type { PersistOptions } from 'zustand/middleware';
import { createPersistStorage } from './storage';

/** Nom de la clé MMKV : une par type de donnée et par utilisateur. */
export function userKey(name: string, userId: string | null): string {
  return `${name}:${userId ?? 'guest'}`;
}

/**
 * Options `persist` d'un store dont les données appartiennent à un utilisateur.
 * `merge` repart toujours des données vides : sans cela, un nouveau compte
 * verrait les données du compte précédent, encore en mémoire.
 */
export function userDataOptions<Store extends Data, Data extends object>(
  name: string,
  emptyData: Data,
  pickData: (state: Store) => Data,
): PersistOptions<Store, Data> {
  return {
    name: userKey(name, null),
    storage: createPersistStorage<Data>(),
    skipHydration: true,
    partialize: pickData,
    merge: (saved, current) => ({
      ...current,
      ...emptyData,
      ...(saved as Partial<Data> | undefined),
    }),
  };
}

export interface UserStore extends Pick<StoreApi<unknown>, 'getState'> {
  persist: {
    setOptions: (options: { name: string }) => void;
    rehydrate: () => Promise<void> | void;
    hasHydrated: () => boolean;
    onFinishHydration: (listener: () => void) => () => void;
  };
}
