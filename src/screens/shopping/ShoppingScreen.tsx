import React from 'react';
import { StateMessage } from '@/components/molecules/StateMessage';
import { TabHeader } from '@/components/organisms/TabHeader';
import { AppLayout } from '@/components/templates/AppLayout';

export function ShoppingScreen() {
  return (
    <AppLayout safeBottom={false} header={<TabHeader title="Courses" />}>
      <StateMessage kind="empty" message="Ta liste de courses est vide." />
    </AppLayout>
  );
}
