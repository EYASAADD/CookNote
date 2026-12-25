import type {
  ShoppingItem,
  ShoppingRow,
  ShoppingSection,
} from '@/types/shopping';
import { normalizeText } from './normalizeText';

const roundQuantity = (quantity: number) => Math.round(quantity * 100) / 100;

/** Deux ingrédients sont identiques s'ils ont le même nom et la même unité. */
export function ingredientKey({
  name,
  unit,
}: Pick<ShoppingItem, 'name' | 'unit'>): string {
  return `${normalizeText(name)}|${normalizeText(unit)}`;
}

/** 200 g de riz + 100 g de riz → 300 g. On n'additionne pas des unités différentes. */
export function mergeIngredients(items: ShoppingItem[]): ShoppingRow[] {
  const rows = items.reduce<Record<string, ShoppingRow>>((merged, item) => {
    const key = ingredientKey(item);
    const row = merged[key];
    return {
      ...merged,
      [key]: {
        key,
        name: row?.name ?? item.name,
        unit: row?.unit ?? item.unit,
        quantity: roundQuantity((row?.quantity ?? 0) + item.quantity),
        itemIds: [...(row?.itemIds ?? []), item.id],
        isChecked: (row?.isChecked ?? true) && item.isChecked,
      },
    };
  }, {});
  return Object.values(rows);
}

export function groupByRecipe(items: ShoppingItem[]): ShoppingSection[] {
  const groups = items.reduce<Record<string, ShoppingItem[]>>(
    (byRecipe, item) => ({
      ...byRecipe,
      [item.recipeId]: [...(byRecipe[item.recipeId] ?? []), item],
    }),
    {},
  );
  return Object.entries(groups).map(([recipeId, recipeItems]) => ({
    key: recipeId,
    title: recipeItems[0]?.recipeTitle ?? '',
    data: mergeIngredients(recipeItems),
  }));
}
