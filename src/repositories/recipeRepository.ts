import rawCatalog from '@assets/data/recipes.json';
import type { Category, Recipe } from '@/types/recipe';
import { isRecipe } from '@/utils/guards';
import { normalizeText } from '@/utils/normalizeText';
import {
  InvalidCatalogError,
  RecipeNotFoundError,
  SimulatedError,
} from './errors';

const MIN_DELAY_MS = 300;
const MAX_DELAY_MS = 800;
const FAILURE_EVERY = 3;

let shouldSimulateErrors = false;
let requestCount = 0;

/** Le JSON est traité comme une donnée inconnue tant qu'il n'est pas vérifié. */
export function parseCatalog(value: unknown): Recipe[] {
  if (!Array.isArray(value)) {
    throw new InvalidCatalogError('une liste est attendue');
  }
  return value.map((item: unknown, index) => {
    if (!isRecipe(item)) {
      throw new InvalidCatalogError(`recette n° ${index + 1}`);
    }
    return item;
  });
}

function wait(): Promise<void> {
  const delay = MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);
  return new Promise(resolve => setTimeout(resolve, delay));
}

/** Imite une source distante : un délai, et parfois un échec. */
async function readCatalog(): Promise<Recipe[]> {
  requestCount += 1;
  const shouldFail = shouldSimulateErrors && requestCount % FAILURE_EVERY === 0;
  await wait();
  if (shouldFail) {
    throw new SimulatedError();
  }
  return parseCatalog(rawCatalog);
}

function matches(recipe: Recipe, query: string): boolean {
  return [recipe.title, ...recipe.ingredients.map(({ name }) => name)].some(
    text => normalizeText(text).includes(query),
  );
}

/** Seul point d'accès au catalogue. */
export const recipeRepository = {
  setErrorSimulation(isEnabled: boolean): void {
    shouldSimulateErrors = isEnabled;
    requestCount = 0;
  },

  getAll(): Promise<Recipe[]> {
    return readCatalog();
  },

  async getById(id: string): Promise<Recipe> {
    const recipe = (await readCatalog()).find(item => item.id === id);
    if (!recipe) {
      throw new RecipeNotFoundError(id);
    }
    return recipe;
  },

  async getByCategory(category: Category): Promise<Recipe[]> {
    return (await readCatalog()).filter(item => item.category === category);
  },

  /** Cherche dans le titre et les ingrédients. */
  async search(text: string): Promise<Recipe[]> {
    const query = normalizeText(text);
    return (await readCatalog()).filter(recipe => matches(recipe, query));
  },

  /** `excludedId` évite de proposer deux fois de suite la même recette. */
  async getRandom(excludedId?: string): Promise<Recipe> {
    const recipes = (await readCatalog()).filter(({ id }) => id !== excludedId);
    const recipe = recipes[Math.floor(Math.random() * recipes.length)];
    if (!recipe) {
      throw new InvalidCatalogError('aucune recette');
    }
    return recipe;
  },
};
