import type { Difficulty, Recipe } from '@/types/recipe';

export interface RecipeFilters {
  difficulty: Difficulty | null;
  maxDuration: number | null;
}

export function filterRecipes(
  recipes: Recipe[],
  { difficulty, maxDuration }: RecipeFilters,
): Recipe[] {
  return recipes.filter(
    recipe =>
      (difficulty === null || recipe.difficulty === difficulty) &&
      (maxDuration === null || recipe.durationMin <= maxDuration),
  );
}
