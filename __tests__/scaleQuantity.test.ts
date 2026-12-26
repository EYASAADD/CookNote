import { formatQuantity, scaleQuantity } from '@/utils/scaleQuantity';

describe('scaleQuantity', () => {
  it.each([
    [200, 2, 4, 400],
    [200, 2, 1, 100],
    [1, 3, 1, 0.33],
    [150, 2, 2, 150],
  ])('%d pour %d → %d personnes = %d', (quantity, base, servings, expected) => {
    expect(scaleQuantity(quantity, base, servings)).toBe(expected);
  });

  it('refuse une recette prévue pour 0 personne', () => {
    expect(() => scaleQuantity(100, 0, 2)).toThrow(RangeError);
  });
});

test('formatQuantity utilise la virgule', () => {
  expect(formatQuantity(0.5)).toBe('0,5');
});
