import { selectAverageRating, useJournalStore } from '@/store/useJournalStore';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { useRecipesStore } from '@/store/useRecipesStore';

/** Statistiques calculées depuis les stores : aucune n'est enregistrée. */
export function useProfileStats() {
  return {
    favorites: useFavoritesStore(state => state.recipeIds.length),
    createdRecipes: useRecipesStore(state => state.myRecipes.length),
    cookedDishes: useJournalStore(state => state.entries.length),
    averageRating: useJournalStore(selectAverageRating),
  };
}
