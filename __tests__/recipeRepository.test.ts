import rawCatalog from '@assets/data/recipes.json';
import {
  InvalidCatalogError,
  RecipeNotFoundError,
  SimulatedError,
} from '@/repositories/errors';
import {
  parseCatalog,
  recipeRepository,
} from '@/repositories/recipeRepository';
import { CATEGORIES } from '@/utils/guards';
import { getRecipeImage } from '@/utils/recipeImages';

/** Avance l'horloge : les tests n'attendent pas le délai simulé. */
async function settle<T>(request: Promise<T>): Promise<T> {
  const [result] = await Promise.allSettled([
    request,
    jest.advanceTimersByTimeAsync(800),
  ]);
  if (result.status === 'rejected') {
    throw result.reason;
  }
  return result.value;
}

beforeEach(() => {
  jest.useFakeTimers();
  recipeRepository.setErrorSimulation(false);
});

afterEach(() => jest.useRealTimers());

describe('catalogue', () => {
  it('a une photo pour chaque recette', () => {
    const missing = parseCatalog(rawCatalog).filter(
      ({ image }) => getRecipeImage(image) === null,
    );
    expect(missing).toEqual([]);
  });

  it('contient au moins 20 recettes valides dans 5 catégories', () => {
    const recipes = parseCatalog(rawCatalog);
    expect(recipes.length).toBeGreaterThanOrEqual(20);
    expect(new Set(recipes.map(({ id }) => id)).size).toBe(recipes.length);
    expect(new Set(recipes.map(({ category }) => category))).toEqual(
      new Set(CATEGORIES),
    );
  });

  it.each([
    ['une valeur qui n’est pas une liste', {}],
    ['une catégorie inconnue', [{ ...rawCatalog[0], category: 'autre' }]],
    ['une recette sans étape', [{ ...rawCatalog[0], steps: [] }]],
  ])('refuse %s', (_label, value) => {
    expect(() => parseCatalog(value)).toThrow(InvalidCatalogError);
  });
});

describe('recipeRepository', () => {
  it('attend au moins 300 ms avant de répondre', async () => {
    const onDone = jest.fn();
    recipeRepository.getAll().then(onDone);
    await jest.advanceTimersByTimeAsync(299);
    expect(onDone).not.toHaveBeenCalled();
    await jest.advanceTimersByTimeAsync(501);
    expect(onDone).toHaveBeenCalled();
  });

  it('trouve une recette, ou lève RecipeNotFoundError', async () => {
    await expect(settle(recipeRepository.getById('r-001'))).resolves.toEqual(
      expect.objectContaining({ title: 'Pâtes au thon' }),
    );
    await expect(
      settle(recipeRepository.getById('r-999')),
    ).rejects.toBeInstanceOf(RecipeNotFoundError);
  });

  it('cherche dans le titre et les ingrédients, sans tenir compte des accents', async () => {
    const titles = async (text: string) =>
      (await settle(recipeRepository.search(text))).map(({ title }) => title);

    expect(await titles('PATES')).toContain('Pâtes au thon');
    expect(await titles('feta')).toEqual(['Salade grecque']);
    expect(await titles('introuvable')).toEqual([]);
  });

  it('filtre par catégorie', async () => {
    const recipes = await settle(recipeRepository.getByCategory('dessert'));
    expect(recipes).toHaveLength(4);
  });

  it('fait échouer une requête sur trois quand la simulation est active', async () => {
    recipeRepository.setErrorSimulation(true);
    await settle(recipeRepository.getAll());
    await settle(recipeRepository.getAll());
    await expect(settle(recipeRepository.getAll())).rejects.toBeInstanceOf(
      SimulatedError,
    );
    await expect(settle(recipeRepository.getAll())).resolves.toBeDefined();
  });
});
