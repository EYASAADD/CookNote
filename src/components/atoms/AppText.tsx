import React from 'react';
import { Text, type TextProps } from 'react-native';
import type { ThemeColors } from '@/theme/colors';
import { useTheme } from '@/theme/ThemeContext';
import { typography, type TextVariant } from '@/theme/typography';

interface AppTextProps extends TextProps {
  variant?: TextVariant;
  color?: keyof ThemeColors;
}

export function AppText({
  variant = 'body',
  color = 'text',
  style,
  ...props
}: AppTextProps) {
  const { colors } = useTheme();
  return (
    <Text
      {...props}
      style={[typography[variant], { color: colors[color] }, style]}
    />
  );
}
