import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Chip } from '@/components/atoms/Chip';
import { spacing } from '@/theme/spacing';
import type { RecipeFilters } from '@/utils/filterRecipes';
import { DIFFICULTIES } from '@/utils/guards';
import { DIFFICULTY_LABELS } from '@/utils/recipeLabels';

const DURATIONS = [15, 30, 60] as const;

export const NO_FILTERS: RecipeFilters = {
  difficulty: null,
  maxDuration: null,
};

interface RecipeFilterBarProps {
  filters: RecipeFilters;
  onChange: (filters: RecipeFilters) => void;
}

/** Un second appui sur un filtre le retire. */
export function RecipeFilterBar({ filters, onChange }: RecipeFilterBarProps) {
  const { difficulty, maxDuration } = filters;
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={styles.bar}
      contentContainerStyle={styles.content}
    >
      <Chip
        label="Toutes"
        selected={difficulty === null && maxDuration === null}
        onPress={() => onChange(NO_FILTERS)}
      />
      {DIFFICULTIES.map(item => (
        <Chip
          key={item}
          label={DIFFICULTY_LABELS[item]}
          selected={item === difficulty}
          onPress={() =>
            onChange({
              ...filters,
              difficulty: item === difficulty ? null : item,
            })
          }
        />
      ))}
      {DURATIONS.map(item => (
        <Chip
          key={item}
          label={`≤ ${item} min`}
          selected={item === maxDuration}
          onPress={() =>
            onChange({
              ...filters,
              maxDuration: item === maxDuration ? null : item,
            })
          }
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bar: { flexGrow: 0 },
  content: {
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
});
