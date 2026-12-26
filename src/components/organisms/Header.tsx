import { ArrowLeft } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '@/components/atoms/AppText';
import { IconButton } from '@/components/atoms/IconButton';
import { spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: React.ReactNode;
  /** Contenu placé sous le titre, sur le dégradé (ex. la recherche). */
  children?: React.ReactNode;
}

export function Header({
  title,
  subtitle,
  onBack,
  right,
  children,
}: HeaderProps) {
  const { colors } = useTheme();
  const { top } = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: top + spacing.md,
          backgroundImage: `linear-gradient(to bottom, ${colors.heroStart}, ${colors.heroEnd})`,
        },
      ]}
    >
      <View style={styles.row}>
        {onBack ? (
          <IconButton
            icon={ArrowLeft}
            accessibilityLabel="Retour"
            onPress={onBack}
          />
        ) : null}
        <View style={styles.titles}>
          <AppText
            variant={onBack ? 'heading' : 'title'}
            accessibilityRole="header"
            numberOfLines={2}
          >
            {title}
          </AppText>
          {subtitle ? <AppText color="heroMuted">{subtitle}</AppText> : null}
        </View>
        {right}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  titles: { flex: 1 },
});
