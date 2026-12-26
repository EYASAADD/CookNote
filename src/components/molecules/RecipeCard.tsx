import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { RecipeImage } from '@/components/atoms/RecipeImage';
import { radius, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import type { Recipe } from '@/types/recipe';
import { DIFFICULTY_LABELS } from '@/utils/recipeLabels';

interface RecipeCardProps {
  recipe: Recipe;
  onPress: (recipeId: string) => void;
  /** Grande carte pour la recette du jour. */
  isLarge?: boolean;
}

export const RecipeCard = memo(function RecipeCardView({
  recipe,
  onPress,
  isLarge = false,
}: RecipeCardProps) {
  const { colors } = useTheme();
  const details = `${recipe.durationMin} min · ${
    DIFFICULTY_LABELS[recipe.difficulty]
  }`;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${recipe.title}, ${details}`}
      onPress={() => onPress(recipe.id)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <RecipeImage
        recipe={recipe}
        iconSize={isLarge ? 56 : 36}
        style={isLarge ? styles.largeImage : styles.image}
      />
      <View style={styles.content}>
        <AppText variant="label" numberOfLines={2}>
          {recipe.title}
        </AppText>
        <AppText variant="caption" color="textMuted">
          {details}
        </AppText>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  pressed: { opacity: 0.85 },
  image: { width: '100%', height: 116 },
  largeImage: { width: '100%', height: 180 },
  content: { gap: spacing.xs, padding: spacing.md },
});
