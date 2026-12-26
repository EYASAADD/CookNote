import type { LucideIcon } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

interface ActionMessageProps {
  icon: LucideIcon;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function ActionMessage({
  icon: Icon,
  message,
  actionLabel,
  onAction,
}: ActionMessageProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      <Icon size={40} color={colors.textMuted} />
      <AppText style={styles.message}>{message}</AppText>
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    padding: spacing.xxl,
  },
  message: { textAlign: 'center' },
});
