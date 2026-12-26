import type { Recipe } from './recipe';

export type Rating = 1 | 2 | 3 | 4 | 5;

export interface JournalEntry {
  id: string;
  recipeId: Recipe['id'];
  /** Copié dans l'entrée : elle reste lisible si la recette est supprimée. */
  recipeTitle: Recipe['title'];
  photo: string;
  /** Date au format ISO, car MMKV n'enregistre que du texte. */
  date: string;
  rating: Rating;
  comment: string;
}

export type JournalEntryInput = Omit<JournalEntry, 'id'>;
