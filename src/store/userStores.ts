import { useAuthStore } from './useAuthStore';
import { useFavoritesStore } from './useFavoritesStore';
import { useJournalStore } from './useJournalStore';
import { useRecipesStore } from './useRecipesStore';
import { useShoppingStore } from './useShoppingStore';
import { userKey, type UserStore } from './userData';

/** Stores dont les données appartiennent à l'utilisateur connecté. */
export const USER_STORES: Record<string, UserStore> = {
  favorites: useFavoritesStore,
  recipes: useRecipesStore,
  shopping: useShoppingStore,
  journal: useJournalStore,
};

function loadUserData(userId: string | null): void {
  Object.entries(USER_STORES).forEach(([name, store]) => {
    store.persist.setOptions({ name: userKey(name, userId) });
    store.persist.rehydrate();
  });
}

/** Relit les données dans MMKV à chaque changement de session. */
export function connectUserStores(): () => void {
  loadUserData(useAuthStore.getState().sessionUserId);
  return useAuthStore.subscribe((state, previous) => {
    if (state.sessionUserId !== previous.sessionUserId) {
      loadUserData(state.sessionUserId);
    }
  });
}
