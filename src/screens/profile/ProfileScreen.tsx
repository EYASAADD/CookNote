import { LogOut, Trash2 } from 'lucide-react-native';
import React, { useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { Button } from '@/components/atoms/Button';
import { SettingSwitch } from '@/components/molecules/SettingSwitch';
import { DeleteAccountModal } from '@/components/organisms/DeleteAccountModal';
import { Header } from '@/components/organisms/Header';
import { ProfileStats } from '@/components/organisms/ProfileStats';
import { RecipeTransfer } from '@/components/organisms/RecipeTransfer';
import { AppLayout } from '@/components/templates/AppLayout';
import type { RootScreenProps } from '@/navigation/types';
import { selectCurrentUser, useAuthStore } from '@/store/useAuthStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTheme } from '@/theme/ThemeContext';

export function ProfileScreen({ navigation }: RootScreenProps<'Profile'>) {
  const { mode, toggleMode } = useTheme();
  const { user, signOut } = useAuthStore(
    useShallow(state => ({
      user: selectCurrentUser(state),
      signOut: state.signOut,
    })),
  );
  const { simulateErrors, setSimulateErrors } = useSettingsStore(
    useShallow(state => ({
      simulateErrors: state.simulateErrors,
      setSimulateErrors: state.setSimulateErrors,
    })),
  );
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  return (
    <AppLayout
      header={
        <Header
          title={user?.name ?? ''}
          subtitle={user?.email}
          onBack={() => navigation.goBack()}
        />
      }
    >
      <ProfileStats />
      <SettingSwitch
        label="Thème sombre"
        value={mode === 'dark'}
        onValueChange={toggleMode}
      />
      <SettingSwitch
        label="Simuler des erreurs"
        description="Fait échouer une requête sur trois, pour tester « Réessayer »."
        value={simulateErrors}
        onValueChange={setSimulateErrors}
      />
      <RecipeTransfer />
      <Button
        label="Se déconnecter"
        icon={LogOut}
        variant="secondary"
        onPress={signOut}
      />
      <Button
        label="Supprimer mon compte"
        icon={Trash2}
        variant="danger"
        onPress={() => setIsDeleteOpen(true)}
      />
      <DeleteAccountModal
        isVisible={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
      />
    </AppLayout>
  );
}
