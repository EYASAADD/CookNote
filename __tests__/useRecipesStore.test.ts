import { SimulatedError } from '@/repositories/errors';
import { recipeRepository } from '@/repositories/recipeRepository';
import { useRecipesStore } from '@/store/useRecipesStore';
import type { Recipe } from '@/types/recipe';

const recipe: Recipe = {
  id: 'r-test',
  title: 'Test',
  category: 'plat',
  difficulty: 'facile',
  durationMin: 10,
  servings: 2,
  image: '',
  ingredients: [{ name: 'Riz', quantity: 100, unit: 'g' }],
  steps: ['Cuire.'],
};
const store = () => useRecipesStore.getState();

beforeEach(() => {
  useRecipesStore.setState(useRecipesStore.getInitialState(), true);
});
afterEach(() => jest.restoreAllMocks());

describe('useRecipesStore', () => {
  it('passe par loading, puis error, puis success après « Réessayer »', async () => {
    jest
      .spyOn(recipeRepository, 'getByCategory')
      .mockRejectedValueOnce(new SimulatedError())
      .mockResolvedValueOnce([recipe]);

    const firstTry = store().loadCategory('plat');
    expect(store().byCategory.plat?.status).toBe('loading');
    await firstTry;
    expect(store().byCategory.plat).toMatchObject({
      status: 'error',
      error: 'unexpected',
    });

    await store().loadCategory('plat');
    expect(store().byCategory.plat).toMatchObject({
      status: 'success',
      data: [recipe],
    });
  });

  it('ignore la réponse d’une recherche dépassée', async () => {
    let answerFirst: (recipes: Recipe[]) => void = () => {};
    jest
      .spyOn(recipeRepository, 'search')
      .mockReturnValueOnce(
        new Promise(resolve => {
          answerFirst = resolve;
        }),
      )
      .mockResolvedValueOnce([recipe]);

    const first = store().search('r');
    await store().search('riz');
    answerFirst([]);
    await first;

    expect(store().searchResults.data).toEqual([recipe]);
  });
});
