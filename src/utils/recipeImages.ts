import type { ImageSourcePropType } from 'react-native';

/**
 * Photos du catalogue. Metro exige un `require` écrit en toutes lettres :
 * ajouter ici une ligne par photo placée dans assets/images/recipes.
 */
const CATALOG_IMAGES: Record<string, ImageSourcePropType> = {};

export function getRecipeImage(image: string): ImageSourcePropType | null {
  if (image.startsWith('file://')) {
    return { uri: image };
  }
  return CATALOG_IMAGES[image] ?? null;
}
