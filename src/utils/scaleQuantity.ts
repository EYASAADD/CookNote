export const MIN_SERVINGS = 1;
export const MAX_SERVINGS = 8;

/** Règle de trois, arrondie à deux décimales. */
export function scaleQuantity(
  quantity: number,
  baseServings: number,
  servings: number,
): number {
  if (baseServings <= 0) {
    throw new RangeError('Le nombre de personnes doit être supérieur à 0');
  }
  return Math.round(((quantity * servings) / baseServings) * 100) / 100;
}

/** 0.5 → « 0,5 » */
export function formatQuantity(quantity: number): string {
  return String(quantity).replace('.', ',');
}
