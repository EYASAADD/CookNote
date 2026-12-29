import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppLogo } from '@/components/atoms/AppLogo';
import { spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

const ILLUSTRATION = require('@assets/images/welcome/launch.webp');
const VISIBLE_MS = 1800;
const FADE_MS = 300;

/**
 * Image plein écran affichée à chaque lancement, au-dessus de l'app.
 * L'écran natif (bootsplash) n'accepte qu'un petit logo : elle prend la suite.
 */
export function LaunchCover() {
  const { colors } = useTheme();
  const { top, bottom } = useSafeAreaInsets();
  const [isVisible, setIsVisible] = useState(true);
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const fade = Animated.timing(opacity, {
      toValue: 0,
      duration: FADE_MS,
      delay: VISIBLE_MS,
      useNativeDriver: true,
    });
    fade.start(({ finished }) => {
      if (finished) {
        setIsVisible(false);
      }
    });
    return () => fade.stop();
  }, [opacity]);

  if (!isVisible) {
    return null;
  }

  return (
    <Animated.View
      style={[
        StyleSheet.absoluteFill,
        styles.container,
        {
          opacity,
          paddingTop: top + spacing.xl,
          paddingBottom: bottom,
          backgroundImage: `linear-gradient(to bottom, ${colors.heroStart}, ${colors.tint} 65%, ${colors.background})`,
        },
      ]}
    >
      <AppLogo />
      <Image
        source={ILLUSTRATION}
        accessible={false}
        fadeDuration={0}
        resizeMode="contain"
        style={styles.image}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: spacing.md },
  image: { flex: 1, width: '100%' },
});
