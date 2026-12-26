import React from 'react';
import {
  Image,
  StyleSheet,
  View,
  type ImageStyle,
  type StyleProp,
} from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import type { Recipe } from '@/types/recipe';
import { getRecipeImage } from '@/utils/recipeImages';
import { CategoryIcon } from './CategoryIcon';

interface RecipeImageProps {
  recipe: Pick<Recipe, 'image' | 'category' | 'title'>;
  style?: StyleProp<ImageStyle>;
  iconSize?: number;
}

/** Photo de la recette, ou l'icône de sa catégorie s'il n'y a pas de photo. */
export function RecipeImage({
  recipe,
  style,
  iconSize = 40,
}: RecipeImageProps) {
  const { colors } = useTheme();
  const source = getRecipeImage(recipe.image);
  const background = { backgroundColor: colors.tint };

  return source ? (
    <Image
      source={source}
      accessibilityLabel={`Photo : ${recipe.title}`}
      resizeMode="cover"
      style={[background, style]}
    />
  ) : (
    <View style={[styles.placeholder, background, style]}>
      <CategoryIcon category={recipe.category} size={iconSize} />
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: { alignItems: 'center', justifyContent: 'center' },
});
