import type { LucideIcon } from 'lucide-react-native';
import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import type { ThemeColors } from '@/theme/colors';
import { radius, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import { AppText } from './AppText';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  icon?: LucideIcon;
  loading?: boolean;
  disabled?: boolean;
}

const variantColors: Record<
  ButtonVariant,
  { background: keyof ThemeColors | null; text: keyof ThemeColors }
> = {
  primary: { background: 'accent', text: 'onAccent' },
  secondary: { background: 'soft', text: 'text' },
  ghost: { background: null, text: 'text' },
  danger: { background: 'soft', text: 'danger' },
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon: Icon,
  loading = false,
  disabled = false,
}: ButtonProps) {
  const { colors } = useTheme();
  const { background, text } = variantColors[variant];
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: background ? colors[background] : 'transparent' },
        pressed && styles.pressed,
        isDisabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors[text]} />
      ) : (
        <>
          {Icon ? <Icon size={20} color={colors[text]} /> : null}
          <AppText variant="label" color={text}>
            {label}
          </AppText>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
  },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.5 },
});
