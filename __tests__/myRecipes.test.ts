import { copyFile, unlink } from '@dr.pogodin/react-native-fs';
import { photoRepository } from '@/repositories/photoRepository';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { useRecipesStore } from '@/store/useRecipesStore';
import { isRecipe } from '@/utils/guards';
import {
  createEmptyForm,
  hasErrors,
  toFormValues,
  toRecipeInput,
  validateRecipeForm,
  type RecipeFormValues,
} from '@/utils/recipeForm';

const filledForm = (): RecipeFormValues => ({
  ...createEmptyForm(),
  title: ' Salade de riz ',
  durationMin: '20',
  image: 'file:///cache/photo.jpg',
  ingredients: [
    { key: 'a', name: 'Riz', quantity: '1,5', unit: 'tasse' },
    { key: 'b', name: '', quantity: '', unit: '' },
  ],
  steps: [
    { key: 'c', text: 'Cuire le riz.' },
    { key: 'd', text: '  ' },
  ],
});
const store = () => useRecipesStore.getState();

describe('formulaire de recette', () => {
  it('exige un titre, une durée, un ingrédient et une étape', () => {
    expect(Object.keys(validateRecipeForm(createEmptyForm())).sort()).toEqual([
      'durationMin',
      'ingredients',
      'rows',
      'steps',
      'title',
    ]);
  });

  it.each(['0', '-2', 'abc', ''])('refuse la quantité « %s »', quantity => {
    const errors = validateRecipeForm({
      ...filledForm(),
      ingredients: [{ key: 'a', name: 'Riz', quantity, unit: 'g' }],
    });
    expect(errors.rows.a).toBeDefined();
    expect(hasErrors(errors)).toBe(true);
  });

  it('nettoie la saisie et ignore les lignes vides', () => {
    expect(hasErrors(validateRecipeForm(filledForm()))).toBe(false);
    expect(toRecipeInput(filledForm())).toMatchObject({
      title: 'Salade de riz',
      durationMin: 20,
      ingredients: [{ name: 'Riz', quantity: 1.5, unit: 'tasse' }],
      steps: ['Cuire le riz.'],
    });
  });
});

describe('recettes personnelles', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useRecipesStore.setState(useRecipesStore.getInitialState(), true);
  });

  it('crée une recette valide et copie sa photo dans les documents', async () => {
    const id = await store().addMyRecipe(toRecipeInput(filledForm()));
    const [recipe] = store().myRecipes;

    expect(recipe?.id).toBe(id);
    expect(isRecipe(recipe)).toBe(true);
    expect(recipe?.image).toMatch(/^photos\/.+\.jpg$/);
    expect(copyFile).toHaveBeenCalledWith(
      '/cache/photo.jpg',
      `/documents/${recipe?.image}`,
    );
    expect(photoRepository.getUri(recipe?.image ?? '')).toBe(
      `file:///documents/${recipe?.image}`,
    );
  });

  it('modifie sans recopier une photo inchangée', async () => {
    const id = await store().addMyRecipe(toRecipeInput(filledForm()));
    const [recipe] = store().myRecipes;
    if (!recipe) {
      throw new Error('recette absente');
    }
    const form = { ...toFormValues(recipe), title: 'Nouveau titre' };
    await store().updateMyRecipe(id, toRecipeInput(form));

    expect(store().myRecipes).toEqual([{ ...recipe, title: 'Nouveau titre' }]);
    expect(copyFile).toHaveBeenCalledTimes(1);
    expect(unlink).not.toHaveBeenCalled();
  });

  it('supprime aussi le favori', async () => {
    const id = await store().addMyRecipe(toRecipeInput(filledForm()));
    useFavoritesStore.getState().toggleFavorite(id);
    store().deleteMyRecipe(id);

    expect(store().myRecipes).toEqual([]);
    expect(useFavoritesStore.getState().recipeIds).not.toContain(id);
  });
});
