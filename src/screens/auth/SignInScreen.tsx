import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { FormField } from '@/components/molecules/FormField';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import { useForm } from '@/hooks/useForm';
import type { AuthScreenProps } from '@/navigation/types';
import { useAuthStore } from '@/store/useAuthStore';
import { spacing } from '@/theme/spacing';
import { validateSignIn, type SignInValues } from '@/utils/validators';

const INITIAL_VALUES: SignInValues = { email: '', password: '' };

export function SignInScreen({ navigation }: AuthScreenProps<'SignIn'>) {
  const { signIn, clearError, status, error } = useAuthStore(
    useShallow(state => ({
      signIn: state.signIn,
      clearError: state.clearError,
      status: state.status,
      error: state.error,
    })),
  );
  const { values, setField, touchField, errorOf, submit } = useForm(
    INITIAL_VALUES,
    validateSignIn,
  );

  // En quittant l'écran, on efface l'erreur pour ne pas la montrer ailleurs.
  useEffect(
    () => navigation.addListener('blur', clearError),
    [navigation, clearError],
  );

  return (
    <AppLayout
      header={
        <Header
          title="Se connecter"
          subtitle="Content de te revoir en cuisine."
          onBack={() => navigation.goBack()}
        />
      }
    >
      <FormField
        label="Email"
        value={values.email}
        onChangeText={text => setField('email', text)}
        onBlur={() => touchField('email')}
        error={errorOf('email')}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <FormField
        label="Mot de passe"
        value={values.password}
        onChangeText={text => setField('password', text)}
        onBlur={() => touchField('password')}
        error={errorOf('password')}
        isPassword
        autoCapitalize="none"
        autoComplete="current-password"
        onSubmitEditing={() => submit(signIn)}
      />
      {error ? (
        <AppText color="danger" accessibilityLiveRegion="polite">
          {error === 'invalid-credentials'
            ? 'Identifiants incorrects.'
            : 'La connexion a échoué. Réessaie.'}
        </AppText>
      ) : null}
      <View style={styles.actions}>
        <Button
          label="Se connecter"
          loading={status === 'loading'}
          onPress={() => submit(signIn)}
        />
        <Button
          label="Créer un compte"
          variant="ghost"
          onPress={() => navigation.navigate('SignUp')}
        />
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  actions: { gap: spacing.sm, marginTop: spacing.sm },
});
