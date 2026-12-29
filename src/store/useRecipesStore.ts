import { randomUUID } from 'react-native-quick-crypto';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { RecipeNotFoundError } from '@/repositories/errors';
import { photoRepository } from '@/repositories/photoRepository';
import { recipeFileRepository } from '@/repositories/recipeFileRepository';
import { recipeRepository } from '@/repositories/recipeRepository';
import type { Category, Recipe, RecipeInput } from '@/types/recipe';
import {
  IDLE_RESOURCE,
  type RecipeError,
  type Resource,
} from '@/types/resource';
import { useFavoritesStore } from './useFavoritesStore';
import { userDataOptions } from './userData';

interface RecipesState {
  catalog: Resource<Recipe[]>;
  featured: Resource<Recipe>;
  searchResults: Resource<Recipe[]>;
  /** Une entrée par catégorie : deux écrans ouverts ne se mélangent pas. */
  byCategory: Partial<Record<Category, Resource<Recipe[]>>>;
  details: Record<string, Resource<Recipe>>;
  /** Recettes créées par l'utilisateur : la seule partie enregistrée. */
  myRecipes: Recipe[];
}

interface RecipesActions {
  loadDiscover: () => Promise<void>;
  loadCatalog: () => Promise<void>;
  drawFeatured: () => Promise<void>;
  loadCategory: (category: Category) => Promise<void>;
  loadRecipe: (id: string) => Promise<void>;
  search: (text: string) => Promise<void>;
  addMyRecipe: (input: RecipeInput) => Promise<string>;
  updateMyRecipe: (id: string, changes: Partial<RecipeInput>) => Promise<void>;
  deleteMyRecipe: (id: string) => void;
  /** Faux si l'utilisateur annule. */
  exportMyRecipes: () => Promise<boolean>;
  /** Nombre de recettes ajoutées, ou null si l'utilisateur annule. */
  importMyRecipes: () => Promise<number | null>;
}

type PersistedRecipes = Pick<RecipesState, 'myRecipes'>;

const EMPTY: PersistedRecipes = { myRecipes: [] };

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
  persist(
    (set, get) => ({
      ...EMPTY,
      catalog: IDLE_RESOURCE,
      featured: IDLE_RESOURCE,
      searchResults: IDLE_RESOURCE,
      byCategory: {},
      details: {},

      loadCatalog: () =>
        track(get().catalog.data, recipeRepository.getAll, resource =>
          set({ catalog: resource }),
        ),

      loadDiscover: async () => {
        const { featured, loadCatalog } = get();
        await Promise.all([
          loadCatalog(),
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

      addMyRecipe: async input => {
        const recipe: Recipe = {
          ...input,
          id: `u-${randomUUID()}`,
          image: await photoRepository.save(input.image),
        };
        set(state => ({ myRecipes: [recipe, ...state.myRecipes] }));
        return recipe.id;
      },

      updateMyRecipe: async (id, changes) => {
        const previous = get().myRecipes.find(recipe => recipe.id === id);
        if (!previous) {
          throw new RecipeNotFoundError(id);
        }
        const image = await photoRepository.save(
          changes.image ?? previous.image,
        );
        set(state => ({
          myRecipes: state.myRecipes.map(recipe =>
            recipe.id === id ? { ...recipe, ...changes, image } : recipe,
          ),
        }));
        if (image !== previous.image) {
          await photoRepository.remove(previous.image);
        }
      },

      deleteMyRecipe: id => {
        const recipe = get().myRecipes.find(item => item.id === id);
        set(state => ({
          myRecipes: state.myRecipes.filter(item => item.id !== id),
        }));
        useFavoritesStore.getState().removeFavorite(id);
        if (recipe) {
          photoRepository.remove(recipe.image);
        }
      },

      exportMyRecipes: () => recipeFileRepository.save(get().myRecipes),

      importMyRecipes: async () => {
        const imported = await recipeFileRepository.open();
        if (!imported) {
          return null;
        }
        // Une recette déjà présente est gardée telle quelle, avec sa photo.
        const knownIds = new Set(get().myRecipes.map(({ id }) => id));
        const added = imported.filter(({ id }) => {
          const isNew = !knownIds.has(id);
          knownIds.add(id);
          return isNew;
        });
        set(state => ({ myRecipes: [...added, ...state.myRecipes] }));
        return added.length;
      },
    }),
    userDataOptions('recipes', EMPTY, ({ myRecipes }) => ({ myRecipes })),
  ),
);
