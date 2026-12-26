import type { Category, Difficulty } from '@/types/recipe';

// Record<Category, …> : ajouter une catégorie oblige à lui donner un libellé.
export const CATEGORY_LABELS: Record<Category, string> = {
  entree: 'Entrées',
  plat: 'Plats',
  dessert: 'Desserts',
  'petit-dejeuner': 'Petit-déjeuner',
  encas: 'En-cas',
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  facile: 'Facile',
  moyen: 'Moyen',
  difficile: 'Difficile',
};
