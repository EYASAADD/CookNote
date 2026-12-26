const PREFIX = 'cooknote://recipe/';

export function createRecipeLink(recipeId: string): string {
  return `${PREFIX}${recipeId}`;
}

/** « cooknote://recipe/r-001 » → « r-001 », ou null si ce n'est pas un lien CookNote. */
export function parseRecipeLink(text: string): string | null {
  const link = text.trim();
  if (!link.toLowerCase().startsWith(PREFIX)) {
    return null;
  }
  const recipeId = link.slice(PREFIX.length);
  return /^[\w-]+$/.test(recipeId) ? recipeId : null;
}
