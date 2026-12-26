import React from 'react';
import { Button } from '@/components/atoms/Button';
import { StateMessage } from '@/components/molecules/StateMessage';
import { TabHeader } from '@/components/organisms/TabHeader';
import { AppLayout } from '@/components/templates/AppLayout';
import type { DiscoverScreenProps } from '@/navigation/types';
import { selectCurrentUser, useAuthStore } from '@/store/useAuthStore';

export function DiscoverScreen({
  navigation,
}: DiscoverScreenProps<'Discover'>) {
  const userName = useAuthStore(state => selectCurrentUser(state)?.name ?? '');

  return (
    <AppLayout
      safeBottom={false}
      header={
        <TabHeader
          title={`Bonjour ${userName}`}
          subtitle="On cuisine quoi aujourd'hui ?"
        />
      }
    >
      <StateMessage kind="empty" message="Le catalogue arrive bientôt." />
      <Button
        label="Voir la catégorie Plats"
        variant="secondary"
        onPress={() => navigation.navigate('Category', { category: 'plat' })}
      />
    </AppLayout>
  );
}
