import { CircleAlert, CookingPot } from 'lucide-react-native';
import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

type StateMessageProps =
  | { kind: 'loading'; message?: string }
  | { kind: 'empty'; message: string }
  | { kind: 'error'; message: string; onRetry: () => void };

/** Les trois états obligatoires d'un écran : chargement, vide, erreur. */
export function StateMessage(props: StateMessageProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      {props.kind === 'loading' ? (
        <ActivityIndicator size="large" color={colors.accent} />
      ) : null}
      {props.kind === 'empty' ? (
        <CookingPot size={40} color={colors.textMuted} />
      ) : null}
      {props.kind === 'error' ? (
        <CircleAlert size={40} color={colors.danger} />
      ) : null}
      <AppText color="textMuted" style={styles.message}>
        {props.message ?? 'Chargement…'}
      </AppText>
      {props.kind === 'error' ? (
        <Button label="Réessayer" variant="secondary" onPress={props.onRetry} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: spacing.lg, padding: spacing.xxl },
  message: { textAlign: 'center' },
});
