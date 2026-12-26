/** Ignore majuscules et accents : « Pâtes » et « pates » sont équivalents. */
export function normalizeText(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}
