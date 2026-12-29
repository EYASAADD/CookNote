import { photoRepository } from '@/repositories/photoRepository';
import { removeUserData } from './storage';
import { useAuthStore } from './useAuthStore';
import { useJournalStore } from './useJournalStore';
import { useRecipesStore } from './useRecipesStore';

/**
 * Supprime le compte connecté, ses données MMKV et ses photos.
 * Renvoie faux, sans rien supprimer, si le mot de passe est incorrect.
 */
export async function deleteAccount(password: string): Promise<boolean> {
  const { sessionUserId, checkPassword, removeAccount } =
    useAuthStore.getState();
  if (!sessionUserId || !(await checkPassword(password))) {
    return false;
  }
  // À lire avant de fermer la session, qui vide les stores.
  const photos = [
    ...useRecipesStore.getState().myRecipes.map(({ image }) => image),
    ...useJournalStore.getState().entries.map(({ photo }) => photo),
  ];
  removeAccount(sessionUserId);
  removeUserData(sessionUserId);
  await Promise.all(photos.map(photoRepository.remove));
  return true;
}
