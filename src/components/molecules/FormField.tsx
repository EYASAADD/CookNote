import { Eye, EyeOff } from 'lucide-react-native';
import React, { useState } from 'react';
import { Pressable, StyleSheet, View, type TextInputProps } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Input } from '@/components/atoms/Input';
import { spacing, TOUCH_SIZE } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

interface FormFieldProps extends TextInputProps {
  label: string;
  error?: string;
  /** Masque la saisie et ajoute le bouton « Afficher le mot de passe ». */
  isPassword?: boolean;
}

export function FormField({
  label,
  error,
  isPassword = false,
  style,
  ...props
}: FormFieldProps) {
  const { colors } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const ToggleIcon = isVisible ? EyeOff : Eye;

  return (
    <View style={styles.container}>
      <AppText variant="label">{label}</AppText>
      <View>
        <Input
          {...props}
          accessibilityLabel={label}
          hasError={Boolean(error)}
          secureTextEntry={isPassword && !isVisible}
          style={[isPassword && styles.passwordInput, style]}
        />
        {isPassword ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isVisible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'
            }
            onPress={() => setIsVisible(visible => !visible)}
            style={styles.toggle}
          >
            <ToggleIcon size={20} color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <AppText
          variant="caption"
          color="danger"
          accessibilityLiveRegion="polite"
        >
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  passwordInput: { paddingRight: TOUCH_SIZE + spacing.sm },
  toggle: {
    position: 'absolute',
    right: spacing.xs,
    top: 0,
    bottom: 0,
    width: TOUCH_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
