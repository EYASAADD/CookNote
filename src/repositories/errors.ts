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

export class InvalidImportError extends Error {
  constructor(details: string) {
    super(`Import impossible : ${details}`);
    this.name = 'InvalidImportError';
  }
}

/** Erreur volontaire du réglage « Simuler des erreurs ». */
export class SimulatedError extends Error {
  constructor() {
    super('Erreur simulée');
    this.name = 'SimulatedError';
  }
}
