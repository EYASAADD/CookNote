import { Trash2 } from 'lucide-react-native';
import React, { useState } from 'react';
import { Modal } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { FormField } from '@/components/molecules/FormField';
import { AppLayout } from '@/components/templates/AppLayout';
import { deleteAccount } from '@/store/deleteAccount';
import { Header } from './Header';

interface DeleteAccountModalProps {
  isVisible: boolean;
  onClose: () => void;
}

/** Après la suppression, la session est fermée et cette fenêtre disparaît. */
export function DeleteAccountModal({
  isVisible,
  onClose,
}: DeleteAccountModalProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string>();
  const [isDeleting, setIsDeleting] = useState(false);

  const changePassword = (text: string) => {
    setPassword(text);
    setError(undefined);
  };

  const close = () => {
    if (!isDeleting) {
      changePassword('');
      onClose();
    }
  };

  const confirm = async () => {
    if (!password) {
      setError('Indique ton mot de passe.');
      return;
    }
    setIsDeleting(true);
    try {
      if (!(await deleteAccount(password))) {
        setError('Mot de passe incorrect.');
      }
    } catch {
      setError('La suppression a échoué. Réessaie.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Modal visible={isVisible} animationType="slide" onRequestClose={close}>
      <AppLayout
        header={<Header title="Supprimer mon compte" onBack={close} />}
      >
        <AppText>
          Ton compte, tes favoris, tes recettes, ta liste de courses, ton carnet
          et tes photos seront effacés de ce téléphone. C'est définitif.
        </AppText>
        <AppText color="textMuted">
          Pour garder tes recettes, exporte-les d'abord depuis ton profil.
        </AppText>
        <FormField
          label="Mot de passe"
          value={password}
          onChangeText={changePassword}
          error={error}
          isPassword
          autoCapitalize="none"
          autoComplete="current-password"
        />
        <Button
          label="Supprimer définitivement"
          icon={Trash2}
          variant="danger"
          loading={isDeleting}
          onPress={confirm}
        />
        <Button
          label="Annuler"
          variant="ghost"
          disabled={isDeleting}
          onPress={close}
        />
      </AppLayout>
    </Modal>
  );
}
