import {
  copyFile,
  DocumentDirectoryPath,
  exists,
  mkdir,
  unlink,
} from '@dr.pogodin/react-native-fs';
import { randomUUID } from 'react-native-quick-crypto';

const FOLDER = 'photos/';
const FILE_SCHEME = 'file://';

const isSaved = (photo: string) => photo.startsWith(FOLDER);
const isTemporary = (photo: string) => photo.startsWith(FILE_SCHEME);

/**
 * Photos de l'utilisateur. La caméra et la galerie donnent un fichier
 * temporaire, qu'Android peut effacer : on le copie dans les documents de l'app.
 * On garde un chemin relatif (« photos/x.jpg »), car le dossier absolu peut
 * changer après une mise à jour.
 */
export const photoRepository = {
  /** Copie une photo temporaire. Les autres valeurs sont renvoyées telles quelles. */
  async save(photo: string): Promise<string> {
    if (!isTemporary(photo)) {
      return photo;
    }
    await mkdir(`${DocumentDirectoryPath}/${FOLDER}`);
    const savedPhoto = `${FOLDER}${randomUUID()}.jpg`;
    await copyFile(
      decodeURI(photo.slice(FILE_SCHEME.length)),
      `${DocumentDirectoryPath}/${savedPhoto}`,
    );
    return savedPhoto;
  },

  /** Un échec laisse un fichier inutile, mais ne doit pas bloquer l'utilisateur. */
  async remove(photo: string): Promise<void> {
    if (!isSaved(photo)) {
      return;
    }
    try {
      const path = `${DocumentDirectoryPath}/${photo}`;
      if (await exists(path)) {
        await unlink(path);
      }
    } catch (error) {
      console.warn('Photo non supprimée', error);
    }
  },

  /** Adresse affichable, ou null si ce n'est pas une photo de l'utilisateur. */
  getUri(photo: string): string | null {
    if (isTemporary(photo)) {
      return photo;
    }
    return isSaved(photo)
      ? `${FILE_SCHEME}${DocumentDirectoryPath}/${photo}`
      : null;
  },
};
