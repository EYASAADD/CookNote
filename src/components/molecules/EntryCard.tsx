import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { radius, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import type { JournalEntry } from '@/types/journal';
import { formatDate } from '@/utils/formatDate';
import { getRecipeImage } from '@/utils/recipeImages';
import { RatingStars } from './RatingStars';

interface EntryCardProps {
  entry: JournalEntry;
  onPress: (entryId: string) => void;
}

export const EntryCard = memo(function EntryCardView({
  entry,
  onPress,
}: EntryCardProps) {
  const { colors } = useTheme();
  const date = formatDate(entry.date);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${entry.recipeTitle}, ${date}, ${entry.rating} sur 5`}
      onPress={() => onPress(entry.id)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <Image
        source={getRecipeImage(entry.photo) ?? undefined}
        style={[styles.photo, { backgroundColor: colors.tint }]}
      />
      <View style={styles.content}>
        <AppText variant="label" numberOfLines={2}>
          {entry.recipeTitle}
        </AppText>
        <AppText variant="caption" color="textMuted">
          {date}
        </AppText>
        <RatingStars value={entry.rating} size={16} />
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  pressed: { opacity: 0.85 },
  photo: { width: 112, minHeight: 112 },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.xs,
    padding: spacing.md,
  },
});
