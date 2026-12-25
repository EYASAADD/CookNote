import { QrCode } from 'lucide-react-native';
import React from 'react';
import { Button } from '@/components/atoms/Button';
import { StateMessage } from '@/components/molecules/StateMessage';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import type { JournalScreenProps } from '@/navigation/types';

export function NewEntryScreen({ navigation }: JournalScreenProps<'NewEntry'>) {
  return (
    <AppLayout
      safeBottom={false}
      header={
        <Header title="Nouvelle entrée" onBack={() => navigation.goBack()} />
      }
    >
      <StateMessage kind="empty" message="Le formulaire arrive bientôt." />
      <Button
        label="Scanner un QR code"
        icon={QrCode}
        variant="secondary"
        onPress={() => navigation.navigate('QrScanner')}
      />
    </AppLayout>
  );
}
