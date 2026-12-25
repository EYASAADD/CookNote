import type { LucideIcon } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { radius, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import { AppText } from './AppText';

interface BadgeProps {
  label: string;
  icon?: LucideIcon;
}

export function Badge({ label, icon: Icon }: BadgeProps) {
  const { colors } = useTheme();
  return (
    <View style={[styles.badge, { backgroundColor: colors.tint }]}>
      {Icon ? <Icon size={14} color={colors.onTint} /> : null}
      <AppText variant="caption" color="onTint">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
});
