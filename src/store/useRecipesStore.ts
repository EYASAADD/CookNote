import { create } from 'zustand';
import { RecipeNotFoundError } from '@/repositories/errors';
import { recipeRepository } from '@/repositories/recipeRepository';
import type { Category, Recipe } from '@/types/recipe';
import {
  IDLE_RESOURCE,
  type RecipeError,
  type Resource,
} from '@/types/resource';

interface RecipesState {
  catalog: Resource<Recipe[]>;
  featured: Resource<Recipe>;
  searchResults: Resource<Recipe[]>;
  /** Une entrée par catégorie : deux écrans ouverts ne se mélangent pas. */
  byCategory: Partial<Record<Category, Resource<Recipe[]>>>;
  details: Record<string, Resource<Recipe>>;
}

interface RecipesActions {
  loadDiscover: () => Promise<void>;
  drawFeatured: () => Promise<void>;
  loadCategory: (category: Category) => Promise<void>;
  loadRecipe: (id: string) => Promise<void>;
  search: (text: string) => Promise<void>;
}

function toRecipeError(error: unknown): RecipeError {
  return error instanceof RecipeNotFoundError ? 'not-found' : 'unexpected';
}

/** Suit une requête : loading, puis success ou error. */
async function track<T>(
  previous: T | null,
  request: () => Promise<T>,
  onChange: (resource: Resource<T>) => void,
): Promise<void> {
  onChange({ status: 'loading', data: previous, error: null });
  try {
    onChange({ status: 'success', data: await request(), error: null });
  } catch (error) {
    onChange({ status: 'error', data: previous, error: toRecipeError(error) });
  }
}

// Numéro de la dernière recherche : une réponse plus ancienne est ignorée.
let lastSearchId = 0;

export const useRecipesStore = create<RecipesState & RecipesActions>()(
  (set, get) => ({
    catalog: IDLE_RESOURCE,
    featured: IDLE_RESOURCE,
    searchResults: IDLE_RESOURCE,
    byCategory: {},
    details: {},

    loadDiscover: async () => {
      const { catalog, featured } = get();
      await Promise.all([
        track(catalog.data, recipeRepository.getAll, resource =>
          set({ catalog: resource }),
        ),
        track(
          featured.data,
          () => recipeRepository.getRandom(),
          resource => set({ featured: resource }),
        ),
      ]);
    },

    drawFeatured: () => {
      const current = get().featured.data;
      return track(
        current,
        () => recipeRepository.getRandom(current?.id),
        resource => set({ featured: resource }),
      );
    },

    loadCategory: category =>
      track(
        get().byCategory[category]?.data ?? null,
        () => recipeRepository.getByCategory(category),
        resource =>
          set(state => ({
            byCategory: { ...state.byCategory, [category]: resource },
          })),
      ),

    loadRecipe: id =>
      track(
        get().details[id]?.data ?? null,
        () => recipeRepository.getById(id),
        resource =>
          set(state => ({ details: { ...state.details, [id]: resource } })),
      ),

    search: text => {
      lastSearchId += 1;
      const searchId = lastSearchId;
      return track(
        get().searchResults.data,
        () => recipeRepository.search(text),
        resource => {
          if (searchId === lastSearchId) {
            set({ searchResults: resource });
          }
        },
      );
    },
  }),
);
