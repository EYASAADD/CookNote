import type { Category, Difficulty, Ingredient, Recipe } from '@/types/recipe';
import { CATEGORY_LABELS, DIFFICULTY_LABELS } from './recipeLabels';

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isPositive(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

export function isCategory(value: unknown): value is Category {
  return (
    typeof value === 'string' && Object.keys(CATEGORY_LABELS).includes(value)
  );
}

export function isDifficulty(value: unknown): value is Difficulty {
  return (
    typeof value === 'string' && Object.keys(DIFFICULTY_LABELS).includes(value)
  );
}

export function isIngredient(value: unknown): value is Ingredient {
  return (
    isObject(value) &&
    isText(value.name) &&
    isPositive(value.quantity) &&
    typeof value.unit === 'string'
  );
}

export function isRecipe(value: unknown): value is Recipe {
  return (
    isObject(value) &&
    isText(value.id) &&
    isText(value.title) &&
    isCategory(value.category) &&
    isDifficulty(value.difficulty) &&
    isPositive(value.durationMin) &&
    isPositive(value.servings) &&
    typeof value.image === 'string' &&
    Array.isArray(value.ingredients) &&
    value.ingredients.length > 0 &&
    value.ingredients.every(isIngredient) &&
    Array.isArray(value.steps) &&
    value.steps.length > 0 &&
    value.steps.every(isText)
  );
}

export const CATEGORIES = Object.keys(CATEGORY_LABELS).filter(isCategory);

export const DIFFICULTIES = Object.keys(DIFFICULTY_LABELS).filter(isDifficulty);
