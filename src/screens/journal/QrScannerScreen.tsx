import React from 'react';
import { StateMessage } from '@/components/molecules/StateMessage';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import type { RootScreenProps } from '@/navigation/types';

export function QrScannerScreen({ navigation }: RootScreenProps<'QrScanner'>) {
  return (
    <AppLayout
      header={
        <Header title="Scanner un QR code" onBack={() => navigation.goBack()} />
      }
    >
      <StateMessage kind="empty" message="La caméra arrive bientôt." />
    </AppLayout>
  );
}
