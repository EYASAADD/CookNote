import React, { type ComponentProps } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { radius, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';
import { typography } from '@/theme/typography';

type InputProps = ComponentProps<typeof TextInput> & {
  hasError?: boolean;
};

export function Input({
  hasError = false,
  multiline,
  style,
  ...props
}: InputProps) {
  const { colors } = useTheme();
  return (
    <TextInput
      {...props}
      multiline={multiline}
      placeholderTextColor={colors.textMuted}
      selectionColor={colors.accent}
      style={[
        typography.body,
        styles.input,
        multiline && styles.multiline,
        {
          color: colors.text,
          backgroundColor: colors.surface,
          borderColor: hasError ? colors.danger : colors.border,
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  multiline: { minHeight: 96, textAlignVertical: 'top' },
});
