import type { Ingredient, Recipe } from './recipe';

export interface ShoppingItem extends Ingredient {
  id: string;
  recipeId: Recipe['id'];
  recipeTitle: Recipe['title'];
  isChecked: boolean;
}

/** Ligne affichée : un article, ou plusieurs articles identiques fusionnés. */
export interface ShoppingRow extends Ingredient {
  key: string;
  itemIds: string[];
  isChecked: boolean;
}

export interface ShoppingSection {
  key: string;
  title: string;
  data: ShoppingRow[];
}
