import type { ImageSourcePropType } from 'react-native';
import { photoRepository } from '@/repositories/photoRepository';

/**
 * Photos du catalogue. Metro exige un `require` écrit en toutes lettres :
 * ajouter ici une ligne par photo placée dans assets/images/recipes.
 */
const CATALOG_IMAGES: Record<string, ImageSourcePropType> = {};

export function getRecipeImage(image: string): ImageSourcePropType | null {
  const photoUri = photoRepository.getUri(image);
  return photoUri ? { uri: photoUri } : CATALOG_IMAGES[image] ?? null;
}
