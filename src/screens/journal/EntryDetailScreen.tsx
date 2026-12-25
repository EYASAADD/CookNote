import React from 'react';
import { StateMessage } from '@/components/molecules/StateMessage';
import { Header } from '@/components/organisms/Header';
import { AppLayout } from '@/components/templates/AppLayout';
import type { JournalScreenProps } from '@/navigation/types';

export function EntryDetailScreen({
  navigation,
  route,
}: JournalScreenProps<'EntryDetail'>) {
  return (
    <AppLayout
      safeBottom={false}
      header={
        <Header title="Plat réalisé" onBack={() => navigation.goBack()} />
      }
    >
      <StateMessage
        kind="empty"
        message={`Détail de l'entrée ${route.params.entryId}.`}
      />
    </AppLayout>
  );
}
