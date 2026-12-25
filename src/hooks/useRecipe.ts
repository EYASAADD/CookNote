import { useCallback, useEffect } from 'react';
import { useRecipesStore } from '@/store/useRecipesStore';
import type { Recipe } from '@/types/recipe';
import { IDLE_RESOURCE, type Resource } from '@/types/resource';

interface UseRecipeResult extends Resource<Recipe> {
  isMine: boolean;
  reload: () => void;
}

/** Trouve une recette personnelle, ou la charge depuis le catalogue. */
export function useRecipe(recipeId: string): UseRecipeResult {
  const myRecipe = useRecipesStore(state =>
    state.myRecipes.find(({ id }) => id === recipeId),
  );
  const resource = useRecipesStore(
    state => state.details[recipeId] ?? IDLE_RESOURCE,
  );
  const loadRecipe = useRecipesStore(state => state.loadRecipe);
  const isMine = myRecipe !== undefined;

  const reload = useCallback(() => {
    loadRecipe(recipeId);
  }, [loadRecipe, recipeId]);

  useEffect(() => {
    if (!isMine) {
      reload();
    }
  }, [isMine, reload]);

  return myRecipe
    ? { status: 'success', data: myRecipe, error: null, isMine, reload }
    : { ...resource, isMine, reload };
}
