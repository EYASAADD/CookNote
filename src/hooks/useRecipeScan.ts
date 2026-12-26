import { useCallback, useRef, useState } from 'react';
import { useRecipesStore } from '@/store/useRecipesStore';
import { parseRecipeLink } from '@/utils/recipeLink';

type ScanState =
  | { step: 'scanning' }
  | { step: 'checking' }
  | { step: 'error'; message: string };

const SCANNING: ScanState = { step: 'scanning' };

/** Vérifie qu'un QR code lu correspond à une recette connue. */
export function useRecipeScan(onFound: (recipeId: string) => void) {
  const [state, setState] = useState<ScanState>(SCANNING);
  // La caméra lit le même code plusieurs fois par seconde : un seul est traité.
  const isBusy = useRef(false);
  const loadRecipe = useRecipesStore(store => store.loadRecipe);

  const handleCode = useCallback(
    async (text: string) => {
      if (isBusy.current) {
        return;
      }
      isBusy.current = true;

      const recipeId = parseRecipeLink(text);
      if (!recipeId) {
        setState({
          step: 'error',
          message: "Ce QR code n'est pas une recette CookNote.",
        });
        return;
      }
      if (
        useRecipesStore.getState().myRecipes.some(({ id }) => id === recipeId)
      ) {
        onFound(recipeId);
        return;
      }

      setState({ step: 'checking' });
      await loadRecipe(recipeId);
      const resource = useRecipesStore.getState().details[recipeId];
      if (resource?.status === 'success') {
        onFound(recipeId);
      } else {
        setState({
          step: 'error',
          message:
            resource?.error === 'not-found'
              ? `Aucune recette ne correspond à ce QR code (${recipeId}).`
              : "La recette n'a pas pu être vérifiée.",
        });
      }
    },
    [loadRecipe, onFound],
  );

  const restart = useCallback(() => {
    isBusy.current = false;
    setState(SCANNING);
  }, []);

  return { state, handleCode, restart };
}
