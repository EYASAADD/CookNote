import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { CategoryIcon } from '@/components/atoms/CategoryIcon';
import { radius, spacing, TOUCH_SIZE } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import type { Category } from '@/types/recipe';
import { CATEGORY_LABELS } from '@/utils/recipeLabels';

interface CategoryCardProps {
  category: Category;
  count: number;
  onPress: (category: Category) => void;
}

export function CategoryCard({ category, count, onPress }: CategoryCardProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(category)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.icon, { backgroundColor: colors.tint }]}>
        <CategoryIcon category={category} />
      </View>
      <View>
        <AppText variant="label">{CATEGORY_LABELS[category]}</AppText>
        <AppText variant="caption" color="textMuted">
          {count > 1 ? `${count} recettes` : `${count} recette`}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    gap: spacing.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderRadius: radius.lg,
  },
  pressed: { opacity: 0.85 },
  icon: {
    width: TOUCH_SIZE,
    height: TOUCH_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
});
