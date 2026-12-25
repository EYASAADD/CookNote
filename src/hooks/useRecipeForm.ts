import { useCallback, useMemo, useState } from 'react';
import type { Recipe, RecipeInput } from '@/types/recipe';
import {
  createEmptyForm,
  createIngredientRow,
  createStepRow,
  hasErrors,
  toFormValues,
  toRecipeInput,
  validateRecipeForm,
  type IngredientRow,
  type RecipeFormErrors,
  type RecipeFormValues,
} from '@/utils/recipeForm';

const NO_ERRORS: RecipeFormErrors = { rows: {} };

/** Formulaire de recette avec ses listes dynamiques. */
export function useRecipeForm(recipe?: Recipe) {
  const [values, setValues] = useState<RecipeFormValues>(() =>
    recipe ? toFormValues(recipe) : createEmptyForm(),
  );
  const [isSubmitted, setIsSubmitted] = useState(false);
  const errors = useMemo(() => validateRecipeForm(values), [values]);

  const change = useCallback((changes: Partial<RecipeFormValues>) => {
    setValues(current => ({ ...current, ...changes }));
  }, []);

  const addIngredient = () =>
    change({ ingredients: [...values.ingredients, createIngredientRow()] });

  const changeIngredient = (key: string, changes: Partial<IngredientRow>) =>
    change({
      ingredients: values.ingredients.map(row =>
        row.key === key ? { ...row, ...changes } : row,
      ),
    });

  const removeIngredient = (key: string) =>
    change({ ingredients: values.ingredients.filter(row => row.key !== key) });

  const addStep = () => change({ steps: [...values.steps, createStepRow()] });

  const changeStep = (key: string, text: string) =>
    change({
      steps: values.steps.map(row => (row.key === key ? { key, text } : row)),
    });

  const removeStep = (key: string) =>
    change({ steps: values.steps.filter(row => row.key !== key) });

  /** Renvoie la recette, ou null si le formulaire contient une erreur. */
  const submit = (): RecipeInput | null => {
    setIsSubmitted(true);
    return hasErrors(errors) ? null : toRecipeInput(values);
  };

  return {
    values,
    errors: isSubmitted ? errors : NO_ERRORS,
    isInvalid: isSubmitted && hasErrors(errors),
    change,
    addIngredient,
    changeIngredient,
    removeIngredient,
    addStep,
    changeStep,
    removeStep,
    submit,
  };
}
