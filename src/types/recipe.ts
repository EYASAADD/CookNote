export type Category =
  | 'entree'
  | 'plat'
  | 'dessert'
  | 'petit-dejeuner'
  | 'encas';

export type Difficulty = 'facile' | 'moyen' | 'difficile';

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface Recipe {
  id: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  durationMin: number;
  servings: number;
  image: string;
  ingredients: Ingredient[];
  steps: string[];
}

/** Recette sans identifiant : ce que le formulaire produit. */
export type RecipeInput = Omit<Recipe, 'id'>;
