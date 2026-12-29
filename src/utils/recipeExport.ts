import { InvalidImportError } from '@/repositories/errors';
import type { Recipe } from '@/types/recipe';
import { isObject, isRecipe } from './guards';

const APP = 'CookNote';
const VERSION = 1;

/** Les identifiants « r-… » sont réservés au catalogue. */
const MY_RECIPE_ID = /^u-[\w-]+$/;

/** Ne garde que les champs connus. Le chemin d'une photo n'a de sens que sur son téléphone. */
function toSharedRecipe(recipe: Recipe): Recipe {
  return {
    id: recipe.id,
    title: recipe.title,
    category: recipe.category,
    difficulty: recipe.difficulty,
    durationMin: recipe.durationMin,
    servings: recipe.servings,
    image: '',
    ingredients: recipe.ingredients.map(({ name, quantity, unit }) => ({
      name,
      quantity,
      unit,
    })),
    steps: recipe.steps,
  };
}

export function createRecipeExport(recipes: Recipe[]): string {
  return JSON.stringify(
    { app: APP, version: VERSION, recipes: recipes.map(toSharedRecipe) },
    null,
    2,
  );
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    throw new InvalidImportError("ce n'est pas du JSON");
  }
}

/** Refuse tout le fichier à la première erreur : rien n'est importé à moitié. */
export function parseRecipeExport(text: string): Recipe[] {
  const file = parseJson(text);
  if (
    !isObject(file) ||
    file.app !== APP ||
    file.version !== VERSION ||
    !Array.isArray(file.recipes)
  ) {
    throw new InvalidImportError('un export CookNote est attendu');
  }
  return file.recipes.map((item: unknown, index) => {
    if (!isRecipe(item) || !MY_RECIPE_ID.test(item.id)) {
      throw new InvalidImportError(`recette n° ${index + 1}`);
    }
    return toSharedRecipe(item);
  });
}
