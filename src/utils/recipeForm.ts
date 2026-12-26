import type { Recipe, RecipeInput } from '@/types/recipe';

export interface IngredientRow {
  key: string;
  name: string;
  quantity: string;
  unit: string;
}

export interface StepRow {
  key: string;
  text: string;
}

/** Valeurs en cours de saisie : les nombres restent du texte. */
export type RecipeFormValues = Omit<
  RecipeInput,
  'durationMin' | 'ingredients' | 'steps'
> & {
  durationMin: string;
  ingredients: IngredientRow[];
  steps: StepRow[];
};

export interface RecipeFormErrors {
  title?: string;
  durationMin?: string;
  ingredients?: string;
  steps?: string;
  /** Erreur de chaque ligne d'ingrédient, retrouvée par sa clé. */
  rows: Record<string, string>;
}

let lastKey = 0;
function createKey(): string {
  lastKey += 1;
  return `row-${lastKey}`;
}

export const createIngredientRow = (): IngredientRow => ({
  key: createKey(),
  name: '',
  quantity: '',
  unit: '',
});

export const createStepRow = (): StepRow => ({ key: createKey(), text: '' });

export function createEmptyForm(): RecipeFormValues {
  return {
    title: '',
    category: 'plat',
    difficulty: 'facile',
    durationMin: '',
    servings: 2,
    image: '',
    ingredients: [createIngredientRow()],
    steps: [createStepRow()],
  };
}

export function toFormValues({ id: _id, ...recipe }: Recipe): RecipeFormValues {
  return {
    ...recipe,
    durationMin: String(recipe.durationMin),
    ingredients: recipe.ingredients.map(({ name, quantity, unit }) => ({
      key: createKey(),
      name,
      quantity: String(quantity).replace('.', ','),
      unit,
    })),
    steps: recipe.steps.map(text => ({ key: createKey(), text })),
  };
}

/** Accepte « 1,5 » et « 1.5 ». Renvoie null si ce n'est pas un nombre > 0. */
export function parsePositiveNumber(text: string): number | null {
  const value = Number(text.trim().replace(',', '.'));
  return Number.isFinite(value) && value > 0 ? value : null;
}

const isBlank = ({ name, quantity, unit }: IngredientRow) =>
  !name.trim() && !quantity.trim() && !unit.trim();

/** Les lignes entièrement vides sont ignorées. */
const filledIngredients = (values: RecipeFormValues) =>
  values.ingredients.filter(row => !isBlank(row));

const filledSteps = (values: RecipeFormValues) =>
  values.steps.map(({ text }) => text.trim()).filter(Boolean);

export function validateRecipeForm(values: RecipeFormValues): RecipeFormErrors {
  const errors: RecipeFormErrors = { rows: {} };
  const ingredients = filledIngredients(values);

  if (!values.title.trim()) {
    errors.title = 'Donne un titre à ta recette.';
  }
  if (parsePositiveNumber(values.durationMin) === null) {
    errors.durationMin = 'Indique une durée supérieure à 0.';
  }
  if (ingredients.length === 0) {
    errors.ingredients = 'Ajoute au moins un ingrédient.';
  }
  if (filledSteps(values).length === 0) {
    errors.steps = 'Ajoute au moins une étape.';
  }
  ingredients.forEach(({ key, name, quantity }) => {
    if (!name.trim()) {
      errors.rows[key] = "Indique le nom de l'ingrédient.";
    } else if (parsePositiveNumber(quantity) === null) {
      errors.rows[key] = 'Indique une quantité supérieure à 0.';
    }
  });
  return errors;
}

export function hasErrors({ rows, ...fields }: RecipeFormErrors): boolean {
  return Object.keys(rows).length > 0 || Object.keys(fields).length > 0;
}

/** À appeler seulement après une validation sans erreur. */
export function toRecipeInput(values: RecipeFormValues): RecipeInput {
  return {
    ...values,
    title: values.title.trim(),
    durationMin: parsePositiveNumber(values.durationMin) ?? 0,
    ingredients: filledIngredients(values).map(({ name, quantity, unit }) => ({
      name: name.trim(),
      quantity: parsePositiveNumber(quantity) ?? 0,
      unit: unit.trim(),
    })),
    steps: filledSteps(values),
  };
}
