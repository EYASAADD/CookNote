import { randomUUID } from 'react-native-quick-crypto';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { photoRepository } from '@/repositories/photoRepository';
import type { JournalEntry, JournalEntryInput } from '@/types/journal';
import { userDataOptions } from './userData';

interface JournalState {
  /** De la plus récente à la plus ancienne. */
  entries: JournalEntry[];
}

interface JournalActions {
  addEntry: (input: JournalEntryInput) => Promise<void>;
  deleteEntry: (id: string) => void;
}

const EMPTY: JournalState = { entries: [] };

export const useJournalStore = create<JournalState & JournalActions>()(
  persist(
    (set, get) => ({
      ...EMPTY,

      addEntry: async input => {
        const entry: JournalEntry = {
          ...input,
          id: randomUUID(),
          photo: await photoRepository.save(input.photo),
        };
        set(({ entries }) => ({
          entries: [entry, ...entries].sort((a, b) =>
            b.date.localeCompare(a.date),
          ),
        }));
      },

      deleteEntry: id => {
        const entry = get().entries.find(item => item.id === id);
        set(({ entries }) => ({
          entries: entries.filter(item => item.id !== id),
        }));
        if (entry) {
          photoRepository.remove(entry.photo);
        }
      },
    }),
    userDataOptions('journal', EMPTY, ({ entries }) => ({ entries })),
  ),
);

/** Note moyenne arrondie à une décimale, ou null si le carnet est vide. */
export function selectAverageRating({ entries }: JournalState): number | null {
  if (entries.length === 0) {
    return null;
  }
  const total = entries.reduce((sum, { rating }) => sum + rating, 0);
  return Math.round((total / entries.length) * 10) / 10;
}
