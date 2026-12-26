import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { userDataOptions } from './userData';

interface FavoritesState {
  recipeIds: string[];
}

interface FavoritesActions {
  toggleFavorite: (recipeId: string) => void;
  removeFavorite: (recipeId: string) => void;
}

const EMPTY: FavoritesState = { recipeIds: [] };

export const useFavoritesStore = create<FavoritesState & FavoritesActions>()(
  persist(
    set => ({
      ...EMPTY,

      toggleFavorite: recipeId =>
        set(({ recipeIds }) => ({
          recipeIds: recipeIds.includes(recipeId)
            ? recipeIds.filter(id => id !== recipeId)
            : [...recipeIds, recipeId],
        })),

      removeFavorite: recipeId =>
        set(({ recipeIds }) => ({
          recipeIds: recipeIds.filter(id => id !== recipeId),
        })),
    }),
    userDataOptions('favorites', EMPTY, ({ recipeIds }) => ({ recipeIds })),
  ),
);
