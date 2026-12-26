import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { recipeRepository } from '@/repositories/recipeRepository';
import { createPersistStorage } from './storage';

interface SettingsState {
  simulateErrors: boolean;
}

interface SettingsActions {
  setSimulateErrors: (isEnabled: boolean) => void;
}

/** Réglage de développement, commun à tout le téléphone. */
export const useSettingsStore = create<SettingsState & SettingsActions>()(
  persist(
    set => ({
      simulateErrors: false,
      setSimulateErrors: isEnabled => {
        recipeRepository.setErrorSimulation(isEnabled);
        set({ simulateErrors: isEnabled });
      },
    }),
    {
      name: 'settings',
      storage: createPersistStorage<SettingsState>(),
      partialize: ({ simulateErrors }) => ({ simulateErrors }),
      onRehydrateStorage: () => state =>
        recipeRepository.setErrorSimulation(state?.simulateErrors ?? false),
    },
  ),
);
