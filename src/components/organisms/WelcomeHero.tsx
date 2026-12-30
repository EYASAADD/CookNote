import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { AppLogo } from '@/components/atoms/AppLogo';
import { AppText } from '@/components/atoms/AppText';
import { spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

const ILLUSTRATION = require('@assets/images/welcome/cookbook.webp');

/** Nom, phrase d'accueil et illustration, terminés par une vague. */
export function WelcomeHero() {
  const { colors } = useTheme();
  const { top } = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: top + spacing.xl,
          backgroundImage: `linear-gradient(to bottom, ${colors.heroStart}, ${colors.tint} 65%, ${colors.background})`,
        },
      ]}
    >
      <AppLogo />
      <AppText color="heroMuted" style={styles.tagline}>
        {'Tes recettes, tes courses\net ton carnet de cuisine.'}
      </AppText>
      <View style={styles.illustration}>
        <Image
          source={ILLUSTRATION}
          accessible={false}
          resizeMode="contain"
          style={styles.image}
        />
      </View>
      <Svg
        style={styles.wave}
        width="100%"
        height={44}
        viewBox="0 0 390 44"
        preserveAspectRatio="none"
      >
        <Path
          d="M0 34C90 -2 150 3 215 24S340 46 390 10V44H0Z"
          fill={colors.background}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', overflow: 'hidden' },
  tagline: { marginTop: spacing.sm, textAlign: 'center' },
  illustration: { flex: 1, alignItems: 'center', marginTop: spacing.sm },
  // Toute la hauteur libre : la vague cache toujours le bas de l'image.
  image: { height: '100%', aspectRatio: 941 / 1146 },
  // Dépasse d'un pixel pour ne pas laisser de trait avec la zone des boutons.
  wave: { position: 'absolute', left: 0, right: 0, bottom: -1 },
});
