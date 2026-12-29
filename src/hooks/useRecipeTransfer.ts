import { useState } from 'react';
import { InvalidImportError } from '@/repositories/errors';
import { useRecipesStore } from '@/store/useRecipesStore';

type Transfer = 'export' | 'import';

interface TransferResult {
  isError: boolean;
  message: string;
}

function describeImport(count: number): string {
  if (count === 0) {
    return 'Tu as déjà toutes les recettes de ce fichier.';
  }
  return count > 1 ? `${count} recettes ajoutées.` : '1 recette ajoutée.';
}

/** Lance un export ou un import, et décrit son résultat. */
export function useRecipeTransfer() {
  const [running, setRunning] = useState<Transfer | null>(null);
  const [result, setResult] = useState<TransferResult | null>(null);
  const exportMyRecipes = useRecipesStore(state => state.exportMyRecipes);
  const importMyRecipes = useRecipesStore(state => state.importMyRecipes);

  /** `request` renvoie le message à afficher, ou null après une annulation. */
  const run = async (
    transfer: Transfer,
    request: () => Promise<string | null>,
  ) => {
    setRunning(transfer);
    setResult(null);
    try {
      const message = await request();
      setResult(message ? { isError: false, message } : null);
    } catch (error) {
      setResult({
        isError: true,
        message:
          error instanceof InvalidImportError
            ? "Ce fichier n'est pas un export CookNote valide."
            : "Le fichier n'a pas pu être traité. Réessaie.",
      });
    } finally {
      setRunning(null);
    }
  };

  return {
    running,
    result,
    exportRecipes: () =>
      run('export', async () =>
        (await exportMyRecipes()) ? 'Fichier enregistré.' : null,
      ),
    importRecipes: () =>
      run('import', async () => {
        const count = await importMyRecipes();
        return count === null ? null : describeImport(count);
      }),
  };
}
