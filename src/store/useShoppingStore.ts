import { randomUUID } from 'react-native-quick-crypto';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Recipe } from '@/types/recipe';
import type { ShoppingItem } from '@/types/shopping';
import { scaleQuantity } from '@/utils/scaleQuantity';
import { userDataOptions } from './userData';

interface ShoppingState {
  items: ShoppingItem[];
}

interface ShoppingActions {
  addRecipe: (recipe: Recipe, servings: number) => void;
  /** Reçoit plusieurs articles, car une ligne fusionnée en regroupe plusieurs. */
  setChecked: (itemIds: string[], isChecked: boolean) => void;
  removeChecked: () => void;
  clear: () => void;
}

const EMPTY: ShoppingState = { items: [] };

export const useShoppingStore = create<ShoppingState & ShoppingActions>()(
  persist(
    set => ({
      ...EMPTY,

      addRecipe: (recipe, servings) =>
        set(({ items }) => ({
          items: [
            ...items,
            ...recipe.ingredients.map(({ name, quantity, unit }) => ({
              id: randomUUID(),
              recipeId: recipe.id,
              recipeTitle: recipe.title,
              name,
              unit,
              quantity: scaleQuantity(quantity, recipe.servings, servings),
              isChecked: false,
            })),
          ],
        })),

      setChecked: (itemIds, isChecked) =>
        set(({ items }) => ({
          items: items.map(item =>
            itemIds.includes(item.id) ? { ...item, isChecked } : item,
          ),
        })),

      removeChecked: () =>
        set(({ items }) => ({ items: items.filter(item => !item.isChecked) })),

      clear: () => set(EMPTY),
    }),
    userDataOptions('shopping', EMPTY, ({ items }) => ({ items })),
  ),
);

export interface ShoppingProgress {
  bought: number;
  total: number;
}

/** Valeur dérivée : elle est calculée, jamais enregistrée. À lire avec useShallow. */
export function selectShoppingProgress({
  items,
}: ShoppingState): ShoppingProgress {
  return {
    bought: items.filter(({ isChecked }) => isChecked).length,
    total: items.length,
  };
}
