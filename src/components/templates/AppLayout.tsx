import React from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

interface AppLayoutProps {
  header?: React.ReactNode;
  /** Zone fixe en bas de l'écran (ex. bouton d'action). */
  footer?: React.ReactNode;
  /** À désactiver quand l'écran contient déjà une FlatList ou une SectionList. */
  scrollable?: boolean;
  /** À désactiver dans les onglets : la barre d'onglets gère déjà le bas. */
  safeBottom?: boolean;
  /** Le contenu passe sous la barre d'état (ex. photo plein écran). */
  isFullBleed?: boolean;
  children: React.ReactNode;
}

export function AppLayout({
  header,
  footer,
  scrollable = true,
  safeBottom = true,
  isFullBleed = false,
  children,
}: AppLayoutProps) {
  const { colors, mode } = useTheme();
  const insets = useSafeAreaInsets();
  const bottom = safeBottom ? insets.bottom : 0;

  return (
    <KeyboardAvoidingView
      behavior="padding"
      style={[styles.fill, { backgroundColor: colors.background }]}
    >
      <StatusBar
        barStyle={mode === 'dark' ? 'light-content' : 'dark-content'}
      />
      {header ?? (isFullBleed ? null : <View style={{ height: insets.top }} />)}
      {scrollable ? (
        <ScrollView
          style={styles.fill}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.content,
            { paddingBottom: spacing.xl + (footer ? 0 : bottom) },
          ]}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={styles.fill}>{children}</View>
      )}
      {footer ? (
        <View style={[styles.footer, { paddingBottom: spacing.lg + bottom }]}>
          {footer}
        </View>
      ) : null}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { flexGrow: 1, padding: spacing.lg, gap: spacing.lg },
  footer: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
});
