import { Clock } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Badge } from '@/components/atoms/Badge';
import { RecipeImage } from '@/components/atoms/RecipeImage';
import { ServingsSelector } from '@/components/molecules/ServingsSelector';
import { radius, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import type { Recipe } from '@/types/recipe';
import { CATEGORY_LABELS, DIFFICULTY_LABELS } from '@/utils/recipeLabels';
import { formatQuantity, scaleQuantity } from '@/utils/scaleQuantity';

interface RecipeContentProps {
  recipe: Recipe;
  servings: number;
  onChangeServings: (servings: number) => void;
}

export function RecipeContent({
  recipe,
  servings,
  onChangeServings,
}: RecipeContentProps) {
  const { colors } = useTheme();

  return (
    <View>
      <RecipeImage recipe={recipe} iconSize={88} style={styles.image} />
      <View style={[styles.sheet, { backgroundColor: colors.background }]}>
        <AppText variant="title" accessibilityRole="header">
          {recipe.title}
        </AppText>
        <View style={styles.badges}>
          <Badge label={`${recipe.durationMin} min`} icon={Clock} />
          <Badge label={DIFFICULTY_LABELS[recipe.difficulty]} />
          <Badge label={CATEGORY_LABELS[recipe.category]} />
        </View>

        <View style={styles.sectionHeader}>
          <AppText variant="heading" accessibilityRole="header">
            Ingrédients
          </AppText>
          <ServingsSelector value={servings} onChange={onChangeServings} />
        </View>
        <View>
          {recipe.ingredients.map(({ name, quantity, unit }, index) => (
            <View
              key={`${index}-${name}`}
              style={[styles.ingredient, { borderBottomColor: colors.border }]}
            >
              <AppText style={styles.ingredientName}>{name}</AppText>
              <AppText color="textMuted">
                {`${formatQuantity(
                  scaleQuantity(quantity, recipe.servings, servings),
                )} ${unit}`}
              </AppText>
            </View>
          ))}
        </View>

        <AppText variant="heading" accessibilityRole="header">
          Préparation
        </AppText>
        {recipe.steps.map((step, index) => (
          <View key={`${index}-${step}`} style={styles.step}>
            <View style={[styles.stepNumber, { backgroundColor: colors.tint }]}>
              <AppText variant="label" color="onTint">
                {index + 1}
              </AppText>
            </View>
            <AppText style={styles.stepText}>{step}</AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 300 },
  sheet: {
    gap: spacing.lg,
    marginTop: -radius.xl,
    padding: spacing.lg,
    paddingTop: spacing.xl,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
  },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  sectionHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  ingredient: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  ingredientName: { flex: 1 },
  step: { flexDirection: 'row', gap: spacing.md },
  stepNumber: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
  },
  stepText: { flex: 1, paddingTop: 5 },
});
