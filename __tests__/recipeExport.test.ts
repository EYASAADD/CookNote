import { readFile, unlink, writeFile } from '@dr.pogodin/react-native-fs';
import { pick, saveDocuments } from '@react-native-documents/picker';
import { InvalidImportError } from '@/repositories/errors';
import { useRecipesStore } from '@/store/useRecipesStore';
import type { Recipe } from '@/types/recipe';
import { createRecipeExport, parseRecipeExport } from '@/utils/recipeExport';

const recipe: Recipe = {
  id: 'u-1',
  title: 'Crêpes « à l’ancienne »',
  category: 'dessert',
  difficulty: 'facile',
  durationMin: 20,
  servings: 4,
  image: 'photos/crepes.jpg',
  ingredients: [{ name: 'Farine', quantity: 250, unit: 'g' }],
  steps: ['Mélanger.', 'Cuire.'],
};
const store = () => useRecipesStore.getState();
const fileWith = (content: string) =>
  jest.mocked(readFile).mockResolvedValueOnce(content);
const canceled = () =>
  Object.assign(new Error('annulé'), { code: 'OPERATION_CANCELED' });

beforeEach(() => {
  jest.clearAllMocks();
  useRecipesStore.setState(useRecipesStore.getInitialState(), true);
});

describe('format du fichier', () => {
  it('relit ce qu’il a écrit, sans la photo', () => {
    expect(parseRecipeExport(createRecipeExport([recipe]))).toEqual([
      { ...recipe, image: '' },
    ]);
  });

  it('ne garde que les champs connus', () => {
    const text = JSON.stringify({
      app: 'CookNote',
      version: 1,
      recipes: [{ ...recipe, image: 'photos/../secret', piege: true }],
    });
    expect(parseRecipeExport(text)).toEqual([{ ...recipe, image: '' }]);
  });

  it.each([
    ['du texte', 'bonjour'],
    ['un autre JSON', '[]'],
    ['une autre version', '{"app":"CookNote","version":2,"recipes":[]}'],
    [
      'une recette incomplète',
      '{"app":"CookNote","version":1,"recipes":[{"id":"u-1"}]}',
    ],
    [
      'un identifiant du catalogue',
      createRecipeExport([{ ...recipe, id: 'r-001' }]),
    ],
  ])('refuse %s', (_, text) => {
    expect(() => parseRecipeExport(text)).toThrow(InvalidImportError);
  });
});

describe('export et import', () => {
  it('enregistre le fichier puis efface la copie temporaire', async () => {
    useRecipesStore.setState({ myRecipes: [recipe] });
    await expect(store().exportMyRecipes()).resolves.toBe(true);
    expect(writeFile).toHaveBeenCalledWith(
      '/cache/cooknote-recettes.json',
      createRecipeExport([recipe]),
      'utf8',
    );
    expect(unlink).toHaveBeenCalledWith('/cache/cooknote-recettes.json');
  });

  it('ajoute les nouvelles recettes sans toucher aux existantes', async () => {
    useRecipesStore.setState({ myRecipes: [recipe] });
    const other = { ...recipe, id: 'u-2', title: 'Gaufres', image: '' };
    fileWith(
      createRecipeExport([{ ...recipe, title: 'Changé' }, other, other]),
    );

    await expect(store().importMyRecipes()).resolves.toBe(1);
    expect(store().myRecipes).toEqual([other, recipe]);
    expect(readFile).toHaveBeenCalledWith(
      '/cache/mon dossier/import.json',
      'utf8',
    );
  });

  it('n’importe rien si une seule recette est invalide', async () => {
    fileWith(createRecipeExport([recipe, { ...recipe, id: 'u-2', steps: [] }]));
    await expect(store().importMyRecipes()).rejects.toThrow(InvalidImportError);
    expect(store().myRecipes).toEqual([]);
  });

  it('accepte une annulation', async () => {
    jest.mocked(saveDocuments).mockRejectedValueOnce(canceled());
    await expect(store().exportMyRecipes()).resolves.toBe(false);
    jest.mocked(pick).mockRejectedValueOnce(canceled());
    await expect(store().importMyRecipes()).resolves.toBeNull();
  });
});
