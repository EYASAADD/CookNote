import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Chip } from '@/components/atoms/Chip';
import { spacing } from '@/theme/spacing';

interface ChipGroupProps<T extends string> {
  label: string;
  options: readonly T[];
  labels: Record<T, string>;
  value: T;
  onChange: (value: T) => void;
}

/** Choix d'une seule valeur parmi une union (catégorie, difficulté…). */
export function ChipGroup<T extends string>({
  label,
  options,
  labels,
  value,
  onChange,
}: ChipGroupProps<T>) {
  return (
    <View style={styles.container}>
      <AppText variant="label">{label}</AppText>
      <View style={styles.chips}>
        {options.map(option => (
          <Chip
            key={option}
            label={labels[option]}
            selected={option === value}
            onPress={() => onChange(option)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
