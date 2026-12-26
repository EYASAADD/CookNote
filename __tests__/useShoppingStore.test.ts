import {
  selectShoppingProgress,
  useShoppingStore,
} from '@/store/useShoppingStore';
import type { Recipe } from '@/types/recipe';
import { groupByRecipe, mergeIngredients } from '@/utils/shoppingSections';

const createRecipe = (
  id: string,
  ingredients: Recipe['ingredients'],
): Recipe => ({
  id,
  title: `Recette ${id}`,
  category: 'plat',
  difficulty: 'facile',
  durationMin: 10,
  servings: 2,
  image: '',
  ingredients,
  steps: ['Cuire.'],
});
const rice = createRecipe('a', [
  { name: 'Riz', quantity: 200, unit: 'g' },
  { name: 'Œufs', quantity: 2, unit: 'pièce' },
]);
const pudding = createRecipe('b', [
  { name: 'riz ', quantity: 100, unit: 'g' },
  { name: 'Riz', quantity: 1, unit: 'tasse' },
]);
const store = () => useShoppingStore.getState();

beforeEach(() => store().clear());

describe('useShoppingStore', () => {
  it('ajoute les quantités recalculées pour le nombre de personnes', () => {
    store().addRecipe(rice, 4);
    expect(store().items.map(({ quantity }) => quantity)).toEqual([400, 4]);
  });

  it('calcule le compteur et retire seulement les articles cochés', () => {
    store().addRecipe(rice, 2);
    const [first] = store().items;
    store().setChecked([first?.id ?? ''], true);
    expect(selectShoppingProgress(store())).toEqual({ bought: 1, total: 2 });

    store().removeChecked();
    expect(store().items.map(({ name }) => name)).toEqual(['Œufs']);
  });
});

describe('affichage de la liste', () => {
  it('crée une section par recette', () => {
    store().addRecipe(rice, 2);
    store().addRecipe(pudding, 2);
    expect(groupByRecipe(store().items).map(({ title }) => title)).toEqual([
      'Recette a',
      'Recette b',
    ]);
  });

  it('fusionne le même ingrédient, mais pas deux unités différentes', () => {
    store().addRecipe(rice, 2);
    store().addRecipe(pudding, 2);
    const rows = mergeIngredients(store().items);

    expect(rows.map(({ quantity, unit }) => `${quantity} ${unit}`)).toEqual([
      '300 g',
      '2 pièce',
      '1 tasse',
    ]);
    store().setChecked(rows[0]?.itemIds ?? [], true);
    expect(mergeIngredients(store().items)[0]?.isChecked).toBe(true);
    expect(selectShoppingProgress(store()).bought).toBe(2);
  });
});
