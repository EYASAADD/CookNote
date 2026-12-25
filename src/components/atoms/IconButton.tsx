import type { LucideIcon } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { radius, TOUCH_SIZE } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

interface IconButtonProps {
  icon: LucideIcon;
  /** Obligatoire : un bouton sans texte doit être décrit au lecteur d'écran. */
  accessibilityLabel: string;
  onPress: () => void;
  active?: boolean;
}

export function IconButton({
  icon: Icon,
  accessibilityLabel,
  onPress,
  active = false,
}: IconButtonProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.surface },
        pressed && styles.pressed,
      ]}
    >
      <Icon
        size={22}
        color={active ? colors.accent : colors.text}
        fill={active ? colors.accent : 'none'}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: TOUCH_SIZE,
    height: TOUCH_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  pressed: { opacity: 0.7 },
});
