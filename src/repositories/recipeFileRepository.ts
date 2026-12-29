import {
  CachesDirectoryPath,
  readFile,
  unlink,
  writeFile,
} from '@dr.pogodin/react-native-fs';
import {
  errorCodes,
  isErrorWithCode,
  keepLocalCopy,
  pick,
  saveDocuments,
} from '@react-native-documents/picker';
import type { Recipe } from '@/types/recipe';
import { createRecipeExport, parseRecipeExport } from '@/utils/recipeExport';

const FILE_NAME = 'cooknote-recettes.json';
const FILE_SCHEME = 'file://';

/** Renvoie null si l'utilisateur ferme le sélecteur de fichiers. */
async function orNullIfCanceled<T>(request: Promise<T>): Promise<T | null> {
  try {
    return await request;
  } catch (error) {
    if (
      isErrorWithCode(error) &&
      error.code === errorCodes.OPERATION_CANCELED
    ) {
      return null;
    }
    throw error;
  }
}

/** Un fichier de cache oublié n'est pas grave : le système finit par l'effacer. */
async function removeTemporary(path: string): Promise<void> {
  try {
    await unlink(path);
  } catch (error) {
    console.warn('Fichier temporaire non supprimé', error);
  }
}

/** Fichiers JSON choisis par l'utilisateur : aucune permission n'est nécessaire. */
export const recipeFileRepository = {
  /** Renvoie faux si l'utilisateur annule. */
  async save(recipes: Recipe[]): Promise<boolean> {
    const path = `${CachesDirectoryPath}/${FILE_NAME}`;
    await writeFile(path, createRecipeExport(recipes), 'utf8');
    try {
      const saved = await orNullIfCanceled(
        saveDocuments({
          sourceUris: [`${FILE_SCHEME}${path}`],
          mimeType: 'application/json',
          fileName: FILE_NAME,
          copy: true,
        }),
      );
      if (saved?.[0].error) {
        throw new Error(saved[0].error);
      }
      return saved !== null;
    } finally {
      await removeTemporary(path);
    }
  },

  /** Renvoie null si l'utilisateur annule. */
  async open(): Promise<Recipe[] | null> {
    // Pas de filtre : certains gestionnaires de fichiers ne reconnaissent pas
    // le type JSON. C'est le contenu qui est vérifié.
    const picked = await orNullIfCanceled(pick());
    if (!picked) {
      return null;
    }
    const [copy] = await keepLocalCopy({
      files: [{ uri: picked[0].uri, fileName: FILE_NAME }],
      destination: 'cachesDirectory',
    });
    if (copy.status === 'error') {
      throw new Error(copy.copyError);
    }
    const path = decodeURI(copy.localUri.slice(FILE_SCHEME.length));
    try {
      return parseRecipeExport(await readFile(path, 'utf8'));
    } finally {
      await removeTemporary(path);
    }
  },
};
