import React from 'react';
import { Button } from '@/components/atoms/Button';
import { StateMessage } from '@/components/molecules/StateMessage';
import { TabHeader } from '@/components/organisms/TabHeader';
import { AppLayout } from '@/components/templates/AppLayout';
import type { JournalScreenProps } from '@/navigation/types';

export function JournalScreen({ navigation }: JournalScreenProps<'Journal'>) {
  return (
    <AppLayout safeBottom={false} header={<TabHeader title="Carnet" />}>
      <StateMessage kind="empty" message="Aucun plat dans ton carnet." />
      <Button
        label="Ajouter un plat"
        onPress={() => navigation.navigate('NewEntry')}
      />
    </AppLayout>
  );
}
