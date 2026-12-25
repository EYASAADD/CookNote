import type { Category, Recipe } from '@/types/recipe';

export function countByCategory(
  recipes: Recipe[],
): Partial<Record<Category, number>> {
  return recipes.reduce<Partial<Record<Category, number>>>(
    (counts, { category }) => ({
      ...counts,
      [category]: (counts[category] ?? 0) + 1,
    }),
    {},
  );
}
