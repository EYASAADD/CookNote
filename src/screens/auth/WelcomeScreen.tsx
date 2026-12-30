import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from '@/components/atoms/Button';
import { WelcomeHero } from '@/components/organisms/WelcomeHero';
import { AppLayout } from '@/components/templates/AppLayout';
import type { AuthScreenProps } from '@/navigation/types';
import { spacing } from '@/theme/spacing';

/** Premier écran quand aucune session n'est ouverte. */
export function WelcomeScreen({ navigation }: AuthScreenProps<'Welcome'>) {
  return (
    <AppLayout
      scrollable={false}
      isFullBleed
      footer={
        <View style={styles.actions}>
          <Button
            label="Créer un compte"
            onPress={() => navigation.navigate('SignUp')}
          />
          <Button
            label="Se connecter"
            variant="secondary"
            onPress={() => navigation.navigate('SignIn')}
          />
        </View>
      }
    >
      <WelcomeHero />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  actions: { gap: spacing.md },
});
