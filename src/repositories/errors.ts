export class RecipeNotFoundError extends Error {
  constructor(readonly recipeId: string) {
    super(`Aucune recette avec l'identifiant « ${recipeId} »`);
    this.name = 'RecipeNotFoundError';
  }
}

export class InvalidCatalogError extends Error {
  constructor(details: string) {
    super(`Catalogue invalide : ${details}`);
    this.name = 'InvalidCatalogError';
  }
}

/** Erreur volontaire du réglage « Simuler des erreurs ». */
export class SimulatedError extends Error {
  constructor() {
    super('Erreur simulée');
    this.name = 'SimulatedError';
  }
}
