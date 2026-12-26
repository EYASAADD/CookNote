import { Star } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import type { Rating } from '@/types/journal';

const STARS: readonly Rating[] = [1, 2, 3, 4, 5];

interface RatingStarsProps {
  value: number;
  /** Sans `onChange`, la note est affichée en lecture seule. */
  onChange?: (value: Rating) => void;
  size?: number;
}

export function RatingStars({ value, onChange, size = 20 }: RatingStarsProps) {
  const { colors } = useTheme();
  const renderStar = (star: number) => (
    <Star
      size={size}
      color={star <= value ? colors.accent : colors.textMuted}
      fill={star <= value ? colors.accent : 'none'}
    />
  );

  if (!onChange) {
    return (
      <View
        accessible
        accessibilityLabel={`Note : ${value} sur 5`}
        style={styles.row}
      >
        {STARS.map(star => (
          <View key={star}>{renderStar(star)}</View>
        ))}
      </View>
    );
  }

  return (
    <View style={styles.row}>
      {STARS.map(star => (
        <Pressable
          key={star}
          accessibilityRole="button"
          accessibilityLabel={`Donner la note ${star} sur 5`}
          accessibilityState={{ selected: star === value }}
          onPress={() => onChange(star)}
          style={styles.touchable}
        >
          {renderStar(star)}
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.xs },
  touchable: { padding: spacing.sm },
});
