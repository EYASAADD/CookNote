import React, { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { FormField } from '@/components/molecules/FormField';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import { useForm } from '@/hooks/useForm';
import type { AuthScreenProps } from '@/navigation/types';
import { useAuthStore } from '@/store/useAuthStore';
import {
  MIN_PASSWORD_LENGTH,
  validateSignUp,
  type SignUpValues,
} from '@/utils/validators';

const INITIAL_VALUES: SignUpValues = {
  name: '',
  email: '',
  password: '',
  confirmation: '',
};

export function SignUpScreen({ navigation }: AuthScreenProps<'SignUp'>) {
  const { signUp, clearError, status, error } = useAuthStore(
    useShallow(state => ({
      signUp: state.signUp,
      clearError: state.clearError,
      status: state.status,
      error: state.error,
    })),
  );
  const { values, setField, touchField, errorOf, submit } = useForm(
    INITIAL_VALUES,
    validateSignUp,
  );

  useEffect(
    () => navigation.addListener('blur', clearError),
    [navigation, clearError],
  );

  const handleEmailChange = (text: string) => {
    setField('email', text);
    if (error === 'email-taken') {
      clearError();
    }
  };

  const handleSubmit = () =>
    submit(({ name, email, password }) => signUp({ name, email, password }));

  return (
    <AppLayout
      header={
        <Header title="Créer un compte" onBack={() => navigation.goBack()} />
      }
    >
      <FormField
        label="Nom"
        value={values.name}
        onChangeText={text => setField('name', text)}
        onBlur={() => touchField('name')}
        error={errorOf('name')}
        autoComplete="name"
      />
      <FormField
        label="Email"
        value={values.email}
        onChangeText={handleEmailChange}
        onBlur={() => touchField('email')}
        error={
          error === 'email-taken'
            ? 'Cet email est déjà utilisé.'
            : errorOf('email')
        }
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
        placeholder={`${MIN_PASSWORD_LENGTH} caractères minimum`}
        isPassword
        autoCapitalize="none"
        autoComplete="new-password"
      />
      <FormField
        label="Confirmer le mot de passe"
        value={values.confirmation}
        onChangeText={text => setField('confirmation', text)}
        onBlur={() => touchField('confirmation')}
        error={errorOf('confirmation')}
        isPassword
        autoCapitalize="none"
        autoComplete="new-password"
        onSubmitEditing={handleSubmit}
      />
      {error === 'unexpected' ? (
        <AppText color="danger" accessibilityLiveRegion="polite">
          Le compte n'a pas pu être créé. Réessaie.
        </AppText>
      ) : null}
      <Button
        label="Créer mon compte"
        loading={status === 'loading'}
        onPress={handleSubmit}
      />
    </AppLayout>
  );
}
