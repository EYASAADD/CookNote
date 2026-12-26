import type { ImageSourcePropType } from 'react-native';
import { photoRepository } from '@/repositories/photoRepository';

/**
 * Photos du catalogue. Metro exige un `require` écrit en toutes lettres :
 * ajouter ici une ligne par photo placée dans assets/images/recipes.
 */
const CATALOG_IMAGES: Record<string, ImageSourcePropType> = {
  'crepes.jpg': require('@assets/images/recipes/crepes.jpg'),
  'curry-pois-chiches.jpg': require('@assets/images/recipes/curry-pois-chiches.jpg'),
  'falafels.jpg': require('@assets/images/recipes/falafels.jpg'),
  'houmous.jpg': require('@assets/images/recipes/houmous.jpg'),
  'mousse-chocolat.jpg': require('@assets/images/recipes/mousse-chocolat.jpg'),
  'omelette-champignons.jpg': require('@assets/images/recipes/omelette-champignons.jpg'),
  'pain-perdu.jpg': require('@assets/images/recipes/pain-perdu.jpg'),
  'pancakes.jpg': require('@assets/images/recipes/pancakes.jpg'),
  'pates-thon.jpg': require('@assets/images/recipes/pates-thon.jpg'),
  'porridge-banane.jpg': require('@assets/images/recipes/porridge-banane.jpg'),
  'quesadillas-fromage.jpg': require('@assets/images/recipes/quesadillas-fromage.jpg'),
  'riz-au-lait.jpg': require('@assets/images/recipes/riz-au-lait.jpg'),
  'riz-saute-legumes.jpg': require('@assets/images/recipes/riz-saute-legumes.jpg'),
  'salade-grecque.jpg': require('@assets/images/recipes/salade-grecque.jpg'),
  'shakshuka.jpg': require('@assets/images/recipes/shakshuka.jpg'),
  'soupe-lentilles.jpg': require('@assets/images/recipes/soupe-lentilles.jpg'),
  'taboule-menthe.jpg': require('@assets/images/recipes/taboule-menthe.jpg'),
  'tarte-pommes.jpg': require('@assets/images/recipes/tarte-pommes.jpg'),
  'toast-avocat.jpg': require('@assets/images/recipes/toast-avocat.jpg'),
  'veloute-carottes.jpg': require('@assets/images/recipes/veloute-carottes.jpg'),
};

export function getRecipeImage(image: string): ImageSourcePropType | null {
  const photoUri = photoRepository.getUri(image);
  return photoUri ? { uri: photoUri } : CATALOG_IMAGES[image] ?? null;
}
